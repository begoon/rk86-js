// The Mikrosha games that tools/build_mikrosha.ts ports to the Radio-86RK.

export interface ManualPatch {
    address: number;
    was: string;
    // Hex bytes, or the name of a label in shim.asm (two bytes, low first).
    now: string;
    note: string;
}

export interface MikroshaGame {
    name: string;
    // Last address to keep, when the file's tail is not part of the program, or
    // the last address of its variables, when they lie past the end of the file.
    end?: number;
    manual?: ManualPatch[];
    // More i8080 code for this game only, assembled after shim.asm.
    extra?: string;
}

// Both «Сапёр» games time their notes with a 28-tick loop counting BC.
const SAPER = `
; was DCX B / NOP / MOV A, C / ORA B / JNZ: 28 ticks a turn, 24 in tonebc
tonebs: push h
        mov h, b
        mov l, c
        mov a, b        ; BC += BC / 8 + BC / 32
        rrc
        rrc
        rrc
        ani 1fh
        mov b, a
        mvi c, 0
        dad b
        rrc
        rrc
        ani 7
        mov b, a
        dad b
        mov b, h
        mov c, l
        pop h
        jmp tonebc
; the same loop with the speaker off
rest:   dcx b
        nop
        mov a, c
        ora b
        jnz rest
        ret
; was LHLD D800
rndhl:  call rnd
        lhld seed
        ret
; the trail of the player, two bytes a step, was right after the variables
        db 0, 0
trail:
`;

export const GAMES: MikroshaGame[] = [
    {
        name: "boks",
        manual: [
            {
                address: 0x04f3,
                was: "0E 07 CD 09 F8",
                now: "CD tonel 00 00",
                note: "нота длиной в гудок МОНИТОРа",
            },
        ],
    },
    { name: "caches" },
    { name: "columns", end: 0x7394 },
    { name: "gonka" },
    {
        name: "gonki",
        manual: [
            { address: 0x0485, was: "36 E0", now: "F3 00", note: "звук выключить" },
            {
                address: 0x048d,
                was: "1B 7A FE 00 C8",
                now: "CD tonede C9 00",
                note: "задержка со звуком",
            },
        ],
    },
    {
        name: "hokkey",
        manual: [
            {
                address: 0x0d0b,
                was: "2B 7C FE FF C2 0B 0D",
                now: "CD tonehl 00 00 00 00",
                note: "задержка со звуком",
            },
        ],
    },
    { name: "iraq91" },
    { name: "kungfu" },
    { name: "powerboat" },
    {
        name: "ring",
        manual: [
            {
                address: 0x0580,
                was: "CD 86 00",
                now: "CD tonebc",
                note: "задержка со звуком",
            },
        ],
    },
    { name: "room" },
    {
        name: "runman",
        manual: [
            {
                address: 0x0ca2,
                was: "0E 0C CD 09 F8",
                now: "CD tones 00 00",
                note: "нота длиной в вывод символа",
            },
        ],
    },
    { name: "samolet" },
    { name: "speed" },
    {
        name: "superalx",
        manual: [
            {
                address: 0x0614,
                was: "0E FF E5 D5 C5 F5",
                now: "11 FB 04 CD tonede C9",
                note: "задержка со звуком",
            },
        ],
    },
    {
        name: "blackwork",
        manual: [
            {
                address: 0x0fb6,
                was: "32 02 C0 CD 51 06 97 32 02 C0",
                now: "B7 CA 51 06 C3 tonebc 00 00 00",
                note: "нота или тихая задержка",
            },
        ],
    },
    { name: "gold" },
    { name: "jump-fk" },
    { name: "peshera" },
    {
        name: "pit",
        manual: [{ address: 0x0556, was: "CD D9 03", now: "CD tonebc", note: "задержка со звуком" }],
    },
    {
        name: "planeta",
        // It scans the matrix through register pairs (STAX B, LDAX D), which
        // leaves no room for a call, so the arrow keys are read here.
        extra: `
scan:   sta kbout
        jmp kbin
steer:  cpi 40h
        jz 05d7h
        lxi h, 1
        mvi a, 7fh
        call scan
        cpi 0feh
        jz 05deh
        lxi h, 0ff00h
        mvi a, 0feh
        call scan
        cpi 0fdh
        jz 05deh
        lxi h, 100h
        mvi a, 0fdh
        call scan
        cpi 0fdh
        jz 05deh
        mvi a, 0bfh
        call scan
        cpi 0fdh
        cz 05e7h
        jmp 05d7h
; was CALL F812 / CNZ F803: wait for the release, keeping the key code
keyup:  push psw
keyup1: call 0f812h
        ora a
        jnz keyup1
        pop psw
        ret
`,
        manual: [
            { address: 0x00e8, was: "3A 02 C0 FE 70", now: "3A 02 80 E6 20", note: "клавиша СС" },
            {
                address: 0x055a,
                was: "01 01 C0 11 00 C0 21 FF 00 3E BF 02 1A",
                now: "21 FF 00 3E BF CD scan 00 00 00 00 00",
                note: "клавиатура: стрелка влево",
            },
            { address: 0x05a5, was: "FE 40 CA D7 05", now: "C3 steer 00 00", note: "клавиатура: остальные клавиши" },
            {
                address: 0x0628,
                was: "2B 7C B5 C2 28 06 3A 45 06 EE 06 E6 06 32 45 06 32 02 C0 3E 32 32 02 D8 32 02 D8 E1 C9",
                now: "3A 45 06 EE 06 32 45 06 CA 3B 06 2B 7C B5 C2 33 06 E1 C9 3E 32 32 period CD tonehl E1 C9",
                note: "нота и пауза по очереди",
            },
            { address: 0x1a3a, was: "CD 12 F8 C4 03 F8", now: "CD keyup 00 00 00", note: "ждать отпускания клавиши" },
            { address: 0x2c46, was: "1B 7A B3 C2 46 63", now: "CD tonede 00 00 00", note: "задержка со звуком" },
        ],
    },
    {
        name: "tank",
        manual: [{ address: 0x0643, was: "CD 4B 06", now: "CD tonebc", note: "задержка со звуком" }],
    },
    {
        name: "saper1",
        end: 0x0b7f,
        extra: SAPER,
        manual: [
            { address: 0x0073, was: "21 7D 0B", now: "21 trail", note: "след сапёра" },
            { address: 0x01c1, was: "0B 00 79 B0 C2 C1 01", now: "CD tonebs 00 00 00 00", note: "нота" },
            { address: 0x02cf, was: "0B 00 79 B0 C2 CF 02", now: "CD tonebs 00 00 00 00", note: "нота" },
            { address: 0x0a0c, was: "0B 00 79 B0 C2 0C 0A", now: "CD tonebs 00 00 00 00", note: "нота" },
            { address: 0x01d0, was: "CD C1 01", now: "CD rest", note: "пауза без звука" },
            { address: 0x02df, was: "CD CF 02", now: "CD rest", note: "пауза без звука" },
            { address: 0x0a1b, was: "CD 0C 0A", now: "CD rest", note: "пауза без звука" },
            { address: 0x03ab, was: "1B 7B B2 C2 AB 03", now: "CD tonede 00 00 00", note: "задержка со звуком" },
            { address: 0x0376, was: "2A 00 D8", now: "CD rndhl", note: "случайное число" },
        ],
    },
    {
        name: "saper2",
        end: 0x0d7f,
        extra: SAPER,
        manual: [
            { address: 0x007d, was: "21 7A 0D", now: "21 trail", note: "след сапёра" },
            { address: 0x0005, was: "CA 1C 00", now: "00 00 00", note: "не отключать звук на РК" },
            { address: 0x020c, was: "0B 00 79 B0 C2 0C 02", now: "CD tonebs 00 00 00 00", note: "нота" },
            { address: 0x031a, was: "0B 00 79 B0 C2 1A 03", now: "CD tonebs 00 00 00 00", note: "нота" },
            { address: 0x0bd3, was: "0B 00 79 B0 C2 D3 0B", now: "CD tonebs 00 00 00 00", note: "нота" },
            { address: 0x021b, was: "CD 0C 02", now: "CD rest", note: "пауза без звука" },
            { address: 0x032a, was: "CD 1A 03", now: "CD rest", note: "пауза без звука" },
            { address: 0x0be2, was: "CD D3 0B", now: "CD rest", note: "пауза без звука" },
            { address: 0x0409, was: "1B 7B B2 C2 09 04", now: "CD tonede 00 00 00", note: "задержка со звуком" },
            { address: 0x0481, was: "1B 7B B2 C2 81 04", now: "CD tonede 00 00 00", note: "задержка со звуком" },
            { address: 0x03d4, was: "2A 00 D8", now: "CD rndhl", note: "случайное число" },
        ],
    },
    {
        name: "richi",
        extra: `
; was CALL FD24: prints A
putc:   mov c, a
        jmp 0f809h
prompt: db "->", 0
; B0 stops the timer: the game without sound
mode:   db 0b6h
; a piece is taken: 255 turns of the loop at 11D6, 155 ticks each
taken:  push d
        lxi d, 1645
        lda mode
        cpi 0b0h
        jz taken1
        mvi a, 1
        sta period
        call tonede
        pop d
        ret
taken1: dcx d
        mov a, d
        ora e
        jnz taken1
        pop d
        ret
; one bit of the recorded sound
voice:  push psw
        lda mode
        cpi 0b0h
        jz voice1
        pop psw
        jmp gate
voice1: pop psw
        ret`,
        manual: [
            { address: 0x005c, was: "32 08 76", now: "00 00 00", note: "ячейка МОНИТОРа Микроши" },
            {
                address: 0x0944,
                was: "FE 25 CA 1B 11",
                now: "FE 26 CC 1B 11",
                note: "ошибка игры: «*» не съедала «&»",
            },
            { address: 0x11d3, was: "C5 06 FF", now: "C3 taken", note: "звук: фишка съедена" },
            { address: 0x156d, was: "32 03 D8", now: "32 mode", note: "без звука" },
            { address: 0x1575, was: "32 03 D8", now: "32 mode", note: "со звуком" },
            { address: 0x1876, was: "21 1B FD", now: "21 prompt", note: "приглашение МОНИТОРа" },
            ...[0x18ce, 0x18df].map((address) => ({
                address,
                was: "32 02 C0",
                now: "CD voice",
                note: "звук победы",
            })),
        ],
    },
];
