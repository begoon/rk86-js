// Call stack reconstruction for the debugger. The i8080 has no frame
// pointer, so this is a heuristic: walk the stack from SP and keep the words
// that look like return addresses, i.e. point right after a CALL / Ccc
// (3 bytes) or an RST (1 byte).

import { isCall } from "./rk86_debugger.js";

export interface StackFrame {
    // Where this word sits on the stack.
    slot: number;
    // The return address (where execution continues).
    returnAddress: number;
    // The call instruction before it and its target (RST n → n*8).
    callAddress: number;
    target: number;
}

export function callStack(
    readByte: (address: number) => number,
    sp: number,
    { maxWords = 64, top = 0x10000 }: { maxWords?: number; top?: number } = {},
): StackFrame[] {
    const frames: StackFrame[] = [];
    for (let n = 0; n < maxWords; n++) {
        const slot = (sp + n * 2) & 0xffff;
        if (slot + 1 >= top) break;
        const ret = readByte(slot) | (readByte((slot + 1) & 0xffff) << 8);
        // A call can't wrap past FFFF: zero words above the stack would
        // otherwise read as returns from an RST 7 (FF) at FFFF.
        const call3 = (ret - 3) & 0xffff;
        const op3 = readByte(call3);
        if (ret >= 3 && isCall(op3) && (op3 & 0xc7) !== 0xc7) {
            const target = readByte((call3 + 1) & 0xffff) | (readByte((call3 + 2) & 0xffff) << 8);
            frames.push({ slot, returnAddress: ret, callAddress: call3, target });
            continue;
        }
        const call1 = (ret - 1) & 0xffff;
        const op1 = readByte(call1);
        if (ret >= 1 && (op1 & 0xc7) === 0xc7) {
            frames.push({ slot, returnAddress: ret, callAddress: call1, target: op1 & 0x38 });
        }
    }
    return frames;
}
