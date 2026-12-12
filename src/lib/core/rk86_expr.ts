// Address expressions for the debugger's address fields.
//
//   F803  0F803h  0xF803  $F803   hex numbers (a token of hex digits is
//                                 always a number, as before)
//   HL SP PC H L                  registers
//   %A %B %C %D %E %BC %DE %HL    any register (the % form is needed where
//                                 the name is also hex: A..E, BC, DE)
//   putc  cursor_addr             symbols
//   [HL]  [SP+2]                  the 16-bit word at that address
//   {HL}  {7600}                  the byte at that address
//   + - & | ( )                   arithmetic and bitwise, wraps to 16 bits
//   == != < > <= >=  && || !      comparisons and logic (1 / 0), for
//                                 breakpoint conditions
//   VAL                           in a read/write breakpoint condition: the
//                                 byte read or written
//
// Examples: `HL`, `[SP]`, `putc+3`, `%DE-1`, `[cursor_addr]`,
// `%A==20 && HL>=76D0`, `VAL!=0`.

export interface ExprContext {
    register(name: string): number | undefined;
    readWord(address: number): number;
    symbol(name: string): number | undefined;
    readByte?(address: number): number;
    // Extra names (VAL), checked before symbols.
    names?: Record<string, number>;
}

export class ExprError extends Error {}

const REGISTERS = new Set(["A", "B", "C", "D", "E", "H", "L", "BC", "DE", "HL", "SP", "PC", "PSW", "F"]);
// Registers that can be written without % because they are not hex.
const PLAIN_REGISTERS = new Set(["H", "L", "HL", "SP", "PC", "PSW"]);

export function evaluate(text: string, ctx: ExprContext): number {
    const tokens = text.match(
        /\s*(\$?[0-9A-Fa-f]+h?\b|0x[0-9A-Fa-f]+|%?[A-Za-z_.?@][\w.?@$]*|==|!=|<=|>=|&&|\|\||[-+()[\]{}<>&|!]|\S)/g,
    );
    if (!tokens) throw new ExprError("пустое выражение");
    const list = tokens.map((t) => t.trim());
    let i = 0;

    const peek = () => list[i];
    const take = () => list[i++];

    function primary(): number {
        const t = take();
        if (t === undefined) throw new ExprError("неожиданный конец выражения");
        if (t === "(") {
            const v = or();
            if (take() !== ")") throw new ExprError("нет закрывающей скобки )");
            return v;
        }
        if (t === "[") {
            const v = or();
            if (take() !== "]") throw new ExprError("нет закрывающей скобки ]");
            return ctx.readWord(v & 0xffff) & 0xffff;
        }
        if (t === "{") {
            const v = or();
            if (take() !== "}") throw new ExprError("нет закрывающей скобки }");
            const a = v & 0xffff;
            return ctx.readByte ? ctx.readByte(a) & 0xff : ctx.readWord(a) & 0xff;
        }
        if (t === "-") return -primary();
        if (t === "+") return primary();
        if (t === "!") return primary() ? 0 : 1;
        let m = /^(?:0x|\$)([0-9A-Fa-f]+)$/i.exec(t) ?? /^([0-9A-Fa-f]+)h?$/i.exec(t);
        if (m) return parseInt(m[1], 16);
        m = /^%([A-Za-z]+)$/.exec(t);
        if (m) {
            const r = m[1].toUpperCase();
            const v = REGISTERS.has(r) ? ctx.register(r) : undefined;
            if (v === undefined) throw new ExprError(`неизвестный регистр ${m[1]}`);
            return v;
        }
        const upper = t.toUpperCase();
        if (PLAIN_REGISTERS.has(upper)) {
            const v = ctx.register(upper);
            if (v !== undefined) return v;
        }
        if (ctx.names && upper in ctx.names) return ctx.names[upper];
        const s = ctx.symbol(t);
        if (s !== undefined) return s;
        throw new ExprError(`неизвестное имя ${t}`);
    }

    function sum(): number {
        let v = primary();
        while (peek() === "+" || peek() === "-") {
            const op = take();
            const r = primary();
            v = op === "+" ? v + r : v - r;
        }
        return v;
    }

    function bits(): number {
        let v = sum();
        while (peek() === "&" || peek() === "|") {
            const op = take();
            const r = sum();
            v = op === "&" ? v & r : v | r;
        }
        return v;
    }

    function compare(): number {
        const v = bits();
        const op = peek();
        if (op === "==" || op === "!=" || op === "<" || op === ">" || op === "<=" || op === ">=") {
            take();
            const [a, b] = [v & 0xffff, bits() & 0xffff];
            const r = op === "==" ? a === b : op === "!=" ? a !== b : op === "<" ? a < b : op === ">" ? a > b : op === "<=" ? a <= b : a >= b;
            return r ? 1 : 0;
        }
        return v;
    }

    function and(): number {
        let v = compare();
        while (peek() === "&&") {
            take();
            const r = compare();
            v = v && r ? 1 : 0;
        }
        return v;
    }

    function or(): number {
        let v = and();
        while (peek() === "||") {
            take();
            const r = and();
            v = v || r ? 1 : 0;
        }
        return v;
    }

    const v = or();
    if (i < list.length) throw new ExprError(`лишнее: ${list.slice(i).join("")}`);
    return v & 0xffff;
}

// Same, but returns null instead of throwing.
export function tryEvaluate(text: string, ctx: ExprContext): number | null {
    try {
        return evaluate(text, ctx);
    } catch {
        return null;
    }
}

// Context over a live CPU, memory and symbol table.
export function machineContext(
    cpu: { regs: number[]; sp: number; pc: number; sf: number; zf: number; hf: number; pf: number; cf: number },
    readByte: (address: number) => number,
    symbol: (name: string) => number | undefined,
): ExprContext {
    return {
        register(name) {
            const r = cpu.regs;
            const f = (cpu.sf << 7) | (cpu.zf << 6) | (cpu.hf << 4) | (cpu.pf << 2) | 0x02 | cpu.cf;
            switch (name) {
                case "A": return r[7];
                case "B": return r[0];
                case "C": return r[1];
                case "D": return r[2];
                case "E": return r[3];
                case "H": return r[4];
                case "L": return r[5];
                case "F": return f;
                case "BC": return (r[0] << 8) | r[1];
                case "DE": return (r[2] << 8) | r[3];
                case "HL": return (r[4] << 8) | r[5];
                case "PSW": return (r[7] << 8) | f;
                case "SP": return cpu.sp;
                case "PC": return cpu.pc;
            }
            return undefined;
        },
        readWord: (a) => readByte(a & 0xffff) | (readByte((a + 1) & 0xffff) << 8),
        readByte: (a) => readByte(a & 0xffff),
        symbol,
    };
}
