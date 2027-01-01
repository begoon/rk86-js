//  Copyright (c) 2025 by Vital72
//  License: MIT
//  www:  http://www.86rk.ru/
//  file: august.video_86rk.js


"use strict"

class august_video_86rk {
	constructor ( crt, font, font_width, font_height, canvas ) {
		this.CRT = crt
		this.Font = new Uint8Array (font)
		this.FontWidth = font_width
		this.FontHeight = font_height
		this.Screen = canvas

		let win = canvas.ownerDocument.defaultView
		let RenderID = 0
		let DrawID = 0
		let Active = true
		let FlipFlop = 0
		let RenderTime = 0
		let Now = August.now ()
		let rendering = () => {
			crt.calc_frame_count ()
			if (Active)
				this.#Frame?.rendering (), this.vrtc ()
		}
		let frame_render = () => {
			let t = August.now () - RenderTime
			if (t < 0)
				return
			if (t > crt.FramePeriod)
				RenderTime += t
			RenderTime += crt.FramePeriod
			rendering ()
		}
		let frame_draw = () => {
			DrawID = win.requestAnimationFrame (frame_draw)
			if (August.now () - Now < 10)
				return
			Now = August.now ()
			if (!RenderID)
				rendering ()
			else if (!Active)
				return
			this.#Frame?.draw ()
		}
		this.#cmd = ( cmd, val ) => {
			switch (cmd) {
				case "reset":
					this.Font = new Uint8Array (font)
					break
				case "start":
					if (this.#Frame)
						break
					this.#Frame = new this.#frame (this)
					canvas.props ({
						"--cols":	crt.CharsPerRow,
						"--rows":	crt.RowsNo
					})
					break
				case "stop":
					this.#Frame?.done ()
					this.#Frame = null
					break
				case "active":
					Active = val
					break
				case "mode":
					if (val)
						August.timer.stop (RenderID), RenderID = 0
					else if (!RenderID)
						RenderID = August.timer.start ({ timeout: 0, callback: frame_render })
					break
				case "done":
					August.timer.stop (RenderID)
					win.cancelAnimationFrame (DrawID)
					break
			}
		}

		crt.hook = n => this.#cmd (n)
		frame_draw ()
	}
	done () {
		this.#cmd ("done")
		this.#Frame?.done ()
		this.#Frame = null
	}
	reset () {
		this.#cmd ("reset")
	}
	on () {
		this.#cmd ("active", 1)
	}
	off () {
		this.#cmd ("active", 0)
	}
	charset ( n ) {
		this.#FontPtr = this.FontHeight * 128 * n
	}
	font ( idx ) {
		return this.Font [this.#FontPtr + idx]
	}
	rgb ( ch ) {
		return {
			r: ch.hglt ? 0x00 : 0xFF,
			g: ch.gpa1 ? 0x00 : 0xFF,
			b: ch.gpa0 ? 0x00 : 0xFF
		}
	}
	vrtc () {
	}
	set mode ( v ) {
		this.#cmd ("mode", +v)
	}
	set retro ( v ) {
		this.#Retro = v
		this.#Frame?.rendering ()
		this.#Frame?.draw ()
	}
	set pen ( p ) {
		this.#Pen = p
	}
	get pen () {
		return this.#Pen
	}

	#frame = class {
		constructor ( video ) {
			this.Video = video
			let width = video.FontWidth * video.CRT.CharsPerRow * 2
			let height = video.CRT.LinesNo * video.CRT.RowsNo * 2
			video.Screen.width = width
			video.Screen.height = height
			video.Screen.prop ("--height", height / 2)
			this.ScreenCtx = video.Screen.getContext ("2d", { alpha: false })
			this.ScreenCtx.fillStyle = "#000"
			this.ScreenCtx.fillRect (0, 0, width, height)
			this.ImageData = this.ScreenCtx.createImageData (width, height)
			this.ln_width = width * 4
			this.blank = video.CRT.Underline > 7
			this.ln_no = video.CRT.LinesNo
			this.ln_mask = video.FontHeight > 8 ? 0x0F : 0x07
			this.ln0 = video.CRT.OffsetLine ? this.ln_no - 1 : 0
			this.fw = video.FontWidth
			this.idx_next_pos = this.fw * 4 - this.ln_width * this.ln_no
			this.idx_next_row = this.ln_width * this.ln_no - this.ln_width / 2
			this.bit_mask0 = 1 << this.fw - 1
			for (let i = 3; i < this.ImageData.data.length; i += 4)
				this.ImageData.data [i] = 0xFF
		}
		done () {
			this.ScreenCtx.fillRect (0, 0, this.Video.Screen.width, this.Video.Screen.height)
		}
		rendering () {
			let CRT = this.Video.CRT
			let Data = this.ImageData.data
			let Retro = this.Video.#Retro ? 0x5F : 0xFF
			let Pen = this.Video.#Pen
			for (let y = 0, idx = 0; y < CRT.RowsNo; y++) {
				for (let x = 0; x < CRT.CharsPerRow; x++) {
					let ch = CRT.char
					let cur = CRT.CursorX == x && CRT.CursorY == y
						&& (!CRT.CursorBlinking || (CRT.FrameCount & 0x08))
					let rgb = this.Video.rgb (ch)
					let rvv = ch.rvv ^ (cur && !CRT.CursorUnderline) ? 0xFF : 0x00
					let blinkin = ch.blinkin && (CRT.FrameCount & 0x10)
					let f_idx = ch.char * this.Video.FontHeight
					let pseudo = ch.pseudo
					for (let ln = this.ln0, ln_c = 0; ln_c < this.ln_no; ln++, ln_c++) {
						if (ln == this.ln_no)
							ln -= this.ln_no
						if (pseudo !== false)
							this.Video.pseudo?.(pseudo (ln_c - CRT.Underline))
						let bit_map = ch.blank
							? 0xFF
							: (ch.lten ^ (cur && CRT.CursorUnderline)) && ln_c == CRT.Underline
							? blinkin
							? ~rvv
							: rvv
							: blinkin || (this.blank && (ln_c == 0 || ln_c == this.ln_no - 1))
							? ~rvv
							: this.Video.font (f_idx + (ln & this.ln_mask)) ^ rvv
						let idx0 = idx * 2
						let idx1 = idx0 + this.ln_width
						for (let bit_mask = this.bit_mask0; bit_mask; bit_mask >>= 1) {
							let mask = bit_map & bit_mask ? 0x00 : 0xFF
							Data [idx0 + 0] = Data [idx0 + 4] = rgb.r & mask
							Data [idx0 + 1] = Data [idx0 + 5] = rgb.g & mask
							Data [idx0 + 2] = Data [idx0 + 6] = rgb.b & mask
							Data [idx1 + 0] = Data [idx1 + 4] = rgb.r & mask & Retro
							Data [idx1 + 1] = Data [idx1 + 5] = rgb.g & mask & Retro
							Data [idx1 + 2] = Data [idx1 + 6] = rgb.b & mask & Retro
							idx0 += 8
							idx1 += 8
						}
						idx += this.ln_width
					}
					idx += this.idx_next_pos
				}
				idx += this.idx_next_row
			}
			if (Pen) {
				let idx = Pen.x * this.fw * 4 + Pen.y * this.ln_width * this.ln_no
				for (let y = 0; y < this.ln_no; y++) {
					for (let p = 0; p < 4; p++) {
						let i = idx * 2 + (p & 1 ? 4 : 0) + (p & 2 ? this.ln_width : 0)
						let d = Pen.p [p]
						for (let x = 0; x < this.fw; x++) {
							Data [i + 0] = d.r.calc (Data [i + 0])
							Data [i + 1] = d.g.calc (Data [i + 1])
							Data [i + 2] = d.b.calc (Data [i + 2])
							i += 8
						}
					}
					idx += this.ln_width
				}
			}
		}
		draw () {
			this.ScreenCtx.putImageData (this.ImageData, 0, 0)
		}
	}

	#cmd = null
	#Frame = null
	#Pen = null
	#FontPtr = 0
	#Retro = 0
}

