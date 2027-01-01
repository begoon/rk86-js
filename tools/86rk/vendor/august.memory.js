//  Copyright (c) 2025 by Vital72
//  License: MIT
//  www:  http://www.86rk.ru/
//  file: august.memory.js


"use strict"

class august_memory {
	constructor ( size, mem ) {
		this.Size = size
		this.Read = new Map
		this.Write = new Map
		if (!mem)
			return
		if (isArray (mem.rw)) for (let m of mem.rw)
			this.insert (m.addr, m.size, m.unit)
		if (isArray (mem.ro)) for (let m of mem.ro)
			this.insert (m.addr, m.size, m.unit, { rd: 1 })
		if (isArray (mem.wo)) for (let m of mem.wo)
			this.insert (m.addr, m.size, m.unit, { wr: 1 })
	}
	insert ( addr, size, unit, mode = { rd: 1, wr: 1 } ) {
		if (isType (unit, Uint8Array))
			unit = new august_memory.array (unit)
		for (let i = 0; i < size; i++) {
			let a = addr + i
			let d = { unit, addr: a % unit.length }
			if (a >= this.Size)
				throw Error ("addr out of bounds")
			if (mode.rd) {
				if (this.Read.has (a))
					throw Error (`intersection at address ${a.hex16}`)
				this.Read.set (a, d)
			}
			if (mode.wr) {
				let wr = this.Write.get (a)
				if (isArray (wr))
					d = [... wr, d]
				else if (isSet (wr))
					d = [wr, d]
				this.Write.set (a, d)
			}
		}
		return this
	}
	get ( a ) {
		if (a >= this.Size)
			return console.error ("get: addr out of bounds"), august_memory.DUMMY_MEM
		let d = this.Read.get (a)
		return isSet (d)
			? d.unit.get (d.addr)
			: august_memory.DUMMY_MEM
	}
	set ( a, v ) {
		if (a >= this.Size)
			return console.error ("set: addr out of bounds"), v
		let d = this.Write.get (a)
		if (isArray (d)) for (let d1 of d)
			d1.unit.set (d1.addr, v)
		else if (isSet (d))
			d.unit.set (d.addr, v)
		return v
	}
	is_device ( a ) {
		return a < this.Size && this.Read.get (a)?.unit instanceof august_device
	}
	get size () {
		return this.Size
	}

	static array = class extends Uint8Array {
		constructor ( array ) {
			super (array.buffer)
		}
		get ( a ) {
			return this [a]
		}
		set ( a, v ) {
			return this [a] = v
		}
	}

	static DUMMY_MEM = 0xFF
}

class august_io extends august_memory {
	interrupt ( iff ) {
	}
	halted () {
	}
}

class august_device {
	constructor ( size, array = Uint8Array ) {
		this.r = new array (size)
	}
	done () {
	}
	get length () {
		return this.r.length
	}
	get hook () {
		return this.#HookHandler
	}
	set hook ( h ) {
		return this.#HookHandler = h
	}
	get ( r ) {
		return this.r [r]
	}
	set ( r, v ) {
		return this.r [r] = v
	}
	to_json () {
		return JSON.stringify (this)
	}
	from_json ( d ) {
		Object.assign (this, JSON.parse (d))
	}

	#HookHandler = null
}

