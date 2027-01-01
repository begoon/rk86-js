// Ports a Mikrosha program to the Radio-86RK: moves the VG75, the DMA and the
// second PPI to their RK addresses, replaces the calls into the middle of the
// Mikrosha monitor, and sends the VI53 timer and the keyboard matrix to the
// routines of shim.asm, which is appended to the program when it is needed.

import { asm } from "asm8080";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { i8080_length } from "../../src/lib/core/i8080_disasm.js";
import type { MikroshaGame } from "./games.ts";

export interface Patch {
    address: number;
    was: number[];
    now: number[];
    note: string;
}

export interface Port {
    start: number;
    end: number;
    data: Uint8Array;
    // Where shim.asm was appended, undefined when the program does not use it.
    shim?: number;
    patches: Patch[];
}

const CALL = 0xcd;
const LXI_H = 0x21;
const STA = 0x32;
const LDA = 0x3a;
const MVI_M = 0x36;
const MVI_A = 0x3e;
const RET = 0xc9;
const EI = 0xfb;
const DI = 0xf3;
const BRANCHES = [CALL, 0xc3, 0xca, 0xc2];

// How far from «speaker on» its delay loop may be.
const DELAY_WINDOW = 48;
// How far from LXI H, C002 the MVI M that drive the speaker may be.
const MVI_WINDOW = 64;

const shim_source = readFileSync(join(import.meta.dir, "shim.asm"), "utf-8");

// What is left to the program of 128 ticks of the timer while the DMA fetches the screen: the
// delay of a turn of tonede, which is 42 ticks without it, and the shift that lengthens the
// count of turns (DE += DE >> stretch), as a turn is taken for 96 ticks.
const TURNS = {
    94: { delay: ["mvi b, 3"], stretch: 0 },
    91: { delay: ["mvi b, 2", "mvi b, 2", "mov c, c"], stretch: 4 },
    84: { delay: ["mvi b, 2", "mov c, c"], stretch: 3 },
    79: { delay: ["mvi b, 2"], stretch: 2 },
};

const stretch_source = (shift: number): string => `
        mov h, d
        mov l, e
        mvi b, ${shift}
tone7:  mov a, h
        ora a
        rar
        mov h, a
        mov a, l
        rar
        mov l, a
        dcr b
        jnz tone7
        dad d
        jnc tone8
        lxi h, 0ffffh
tone8:  xchg`;

function shim_for(turn: keyof typeof TURNS): string {
    const { delay, stretch } = TURNS[turn];
    return shim_source
        .replace("        STRETCH\n", stretch ? `${stretch_source(stretch)}\n` : "")
        .replace("tone3:  TURN", `tone3:  ${delay.join("\n        ")}`);
}

function assemble_shim(
    origin: number,
    { extra = "", turn = 94 }: MikroshaGame,
): { code: number[]; labels: Record<string, number> } {
    const source = `${shim_for(turn)}\n${extra}\n`;
    const names = [...source.matchAll(/^([a-z_0-9]+):/gm)].map((match) => match[1]);
    // The labels come back as a table of words at address 0.
    const table = names.map((label) => `        dw ${label}`).join("\n");
    const sections = asm(`        org ${origin}\n${source}\n        org 0\n${table}\n`);
    const code = sections.find((section) => section.start === origin)!.data as number[];
    const words = sections.find((section) => section.start === 0)!.data as number[];
    const labels: Record<string, number> = {};
    names.forEach((label, i) => (labels[label] = words[i * 2] | (words[i * 2 + 1] << 8)));
    return { code: [...code], labels };
}

export const hex = (value: number, digits = 2): string => value.toString(16).toUpperCase().padStart(digits, "0");

const word = (value: number): number[] => [value & 0xff, value >> 8];

export function port(file: Uint8Array, game: MikroshaGame): Port {
    const start = (file[0] << 8) | file[1];
    const file_end = (file[2] << 8) | file[3];
    const end = game.end ?? file_end;
    // Past the file's own end are the variables of the program, as zeros.
    const data = new Uint8Array(end - start + 1);
    data.set(file.subarray(4, 4 + Math.min(end, file_end) - start + 1));
    const { code, labels } = assemble_shim(end + 1, game);
    const patches: Patch[] = [];

    const operand = (i: number): number => data[i] | (data[i + 1] << 8);
    const put = (i: number, now: number[], note: string): void => {
        patches.push({
            address: start + i,
            was: [...data.subarray(i, i + now.length)],
            now,
            note,
        });
        data.set(now, i);
    };
    const call = (label: string): number[] => [CALL, ...word(labels[label])];

    // On the Partner the same writes open the speaker with a 0 in D902.
    const is_open = (value: number): boolean => ((value & 2) !== 0) !== (game.partner ?? false);

    const uses_random = data.some((byte, i) => byte === LDA && operand(i + 1) === 0xd801);

    // MVI M after LXI H, C002 open and close the speaker.
    const patch_gate_writes = (from: number): void => {
        const limit = Math.min(data.length, from + MVI_WINDOW);
        for (let i = from; i < limit && data[i] !== LXI_H && data[i] !== RET; i += i8080_length(data[i])) {
            if (data[i] === MVI_M)
                put(i, [is_open(data[i + 1]) ? EI : DI, 0], is_open(data[i + 1]) ? "звук включить" : "звук выключить");
        }
    };

    // By hand first, so the rules below don't see what it replaces.
    for (const { address, was, now, note } of game.manual ?? []) {
        const found = [...data.subarray(address - start, address - start + was.split(" ").length)]
            .map((byte) => hex(byte))
            .join(" ");
        if (found !== was) throw new Error(`${game.name} ${hex(address, 4)}: expected ${was}, found ${found}`);
        put(
            address - start,
            now.split(" ").flatMap((token) => (token in labels ? word(labels[token]) : [parseInt(token, 16)])),
            note,
        );
    }

    for (let i = 0; i < data.length - 2; i++) {
        const opcode = data[i];
        const address = operand(i + 1);
        const writes = opcode === STA || opcode === LXI_H;
        const moved = (to: number): number[] => [opcode, ...word(to)];

        if (game.partner && (writes || opcode === LDA)) {
            // These were Mikrosha games too: FAFA holds the period that D802 had.
            if (opcode === STA && address === 0xfafa) put(i, moved(labels.period), "период ноты");
            else if (opcode === STA && address === 0xd902) {
                if (data[i - 2] !== MVI_A) throw new Error(`${game.name} ${hex(start + i, 4)}: what goes to D902?`);
                const open = is_open(data[i - 1]);
                put(i - 2, [open ? EI : DI, 0, 0, 0, 0], open ? "звук включить" : "звук выключить");
            } else if (opcode === LXI_H && address === 0xd902) {
                put(i, moved(labels.timer), "звук: вентиль");
                patch_gate_writes(i + 3);
            } else if (address === 0xd900 || address === 0xd901) put(i, moved(address - 0x5900), "клавиатура");
            else continue;
        } else if (writes || opcode === LDA) {
            if (address === 0xd000 || address === 0xd001) put(i, moved(address - 0x1000), "ВГ75");
            else if (writes && [0xf804, 0xf805, 0xf808].includes(address))
                put(i, moved(0xe000 | (address & 15)), "ВТ57");
            else if (address >= 0xc800 && address <= 0xc803) {
                put(i, moved([0xa001, 0xa000, 0xa002, 0xa003][address & 3]), "второй ВВ55");
            } else if (opcode === STA && address === 0xc002) put(i, call("gate"), "звук: вентиль");
            else if (opcode === LDA && address === 0xc002) put(i, call("mods"), "СС, УС, РУС/ЛАТ");
            else if (opcode === STA && address === 0xc001) put(i, moved(labels.kbout), "клавиатура: выбор линий");
            else if (opcode === LDA && address === 0xc000) put(i, call("kbin"), "клавиатура: чтение");
            else if (opcode === LDA && address === 0xd801) put(i, call("rnd"), "случайное число");
            else if (writes && address === 0xd802) put(i, moved(labels.period), "период ноты");
            else if (writes && address >= 0xd800 && address <= 0xd803) put(i, moved(labels.timer), "режим таймера");
            else if (opcode === LXI_H && address === 0xc002) {
                put(i, moved(labels.timer), "звук: вентиль");
                patch_gate_writes(i + 3);
            } else continue;
        } else if (BRANCHES.includes(opcode) && address === 0xfeea) {
            put(i, moved(uses_random ? labels.key : 0xf81b), "код клавиши");
        } else if (BRANCHES.includes(opcode) && address === 0xfd24) {
            put(i, moved(labels.putc), "вывод символа из A");
        } else if (BRANCHES.includes(opcode) && address === 0xf89d) {
            put(i, moved(0xf86c), "выход в МОНИТОР");
        } else continue;
        i += 2;
    }

    // A delay between «speaker on» and «speaker off» becomes a tone.
    const is_gate_call = (i: number): boolean => data[i] === CALL && operand(i + 1) === labels.gate;
    const gates = patches.filter(
        (patch) => patch.now[0] === EI || (patch.now[0] === CALL && operand(patch.address - start + 1) === labels.gate),
    );
    for (const gate of game.gated ? [] : gates) {
        const from = gate.address - start + 1;
        const limit = Math.min(data.length - 7, from + DELAY_WINDOW);
        for (let i = from; i < limit; i++) {
            const starts = (...bytes: number[]): boolean =>
                [...bytes, ...word(start + i)].every((byte, k) => data[i + k] === byte);
            // DCX D / MOV A, D / ORA E / JNZ
            if (starts(0x1b, 0x7a, 0xb3, 0xc2)) put(i, [...call("tonede"), 0, 0, 0], "задержка со звуком");
            // DCX D / MOV A, D / CPI 0 / JNZ
            else if (starts(0x1b, 0x7a, 0xfe, 0, 0xc2)) put(i, [...call("tonede"), 0, 0, 0, 0], "задержка со звуком");
            // DCR A / JNZ
            else if (starts(0x3d, 0xc2)) put(i, [...call("tonea"), 0], "задержка со звуком");
            else if (data[i] === RET || data[i] === DI || is_gate_call(i)) break;
        }
    }

    const shim_end = end + code.length;
    const needs_shim = patches.some(({ now }) => {
        const target = now.length >= 3 ? now[1] | (now[2] << 8) : 0;
        return [CALL, LXI_H, STA, 0xc3, 0xca, 0xc2].includes(now[0]) && target > end && target <= shim_end;
    });
    patches.sort((a, b) => a.address - b.address);
    if (!needs_shim) return { start, end, data, patches };
    return {
        start,
        end: shim_end,
        data: Uint8Array.from([...data, ...code]),
        shim: end + 1,
        patches,
    };
}
