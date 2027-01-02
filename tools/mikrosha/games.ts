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
    // The original is a version for the Partner 01.01 made from a Mikrosha game (.rkp).
    partner?: boolean;
    // The speaker is switched on and off to make the sound: leave the delays between as they are.
    gated?: boolean;
    // CPU ticks left of 128 while the DMA fetches the game's screen (see TURNS in port.ts); 94 on
    // the monitor's screen.
    turn?: 94 | 91 | 84 | 79;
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

// Real notes: both bytes of the timer's counter, the periods in ticks.
const NOTE = `
; DE = period in ticks, BC = length in 16 ticks
CYCLE   equ 131         ; ticks of a period outside its two loops
note:   push h
        mov h, d        ; the DMA leaves the program 0.738 of the timer's ticks:
        mov l, e        ; DE -= DE / 4 + DE / 64 - DE / 256
        mvi a, 2
        call shift
        call minus
        mvi a, 4
        call shift
        call minus
        mvi a, 2
        call shift
        dad d
        xchg
        lxi h, -CYCLE
        dad d
        mov a, l        ; what is left of a turn of 32 ticks is added up
        rlc
        rlc
        rlc
        ani 0f8h
        sta part
        mvi a, 5
        call shift
        xchg            ; DE = turns in a period
        mvi a, 4
        call shift
        push h          ; period / 16
        mov h, d
        mov l, e
        mvi a, 1
        call shift
        shld half1
        mov a, e
        sub l
        mov l, a
        mov a, d
        sbb h
        mov h, a
        shld half2
        pop d
note1:  ei
        lhld half1
note2:  dcx h
        mov a, h
        ora l
        nop
        nop
        jnz note2
        di
        lda sum
        lxi h, part
        add m
        sta sum
        lhld half2
        jnc note3
        inx h
note3:  dcx h
        mov a, h
        ora l
        nop
        nop
        jnz note3
        mov a, c
        sub e
        mov c, a
        mov a, b
        sbb d
        mov b, a
        jnc note1
        pop h
        ret
; DE -= HL
minus:  mov a, e
        sub l
        mov e, a
        mov a, d
        sbb h
        mov d, a
        ret
; HL >>= A
shift:  push b
        mov b, a
shift1: mov a, h
        ora a
        rar
        mov h, a
        mov a, l
        rar
        mov l, a
        dcr b
        jnz shift1
        pop b
        ret
`;

const NOTE_DATA = `
part:   db 0
sum:    db 0
half1:  dw 0
half2:  dw 0
`;

const KARATE = `${NOTE}
; HL turns of 24 ticks
silent: dcx h
        mov a, h
        ora l
        jnz silent
        ret
; BC * A
times:  lxi h, 0
times1: dad b
        dcr a
        jnz times1
        ret
; the tune of the orders: notes of two bytes, 0 = a rest, FF = the end
tune1:  lxi h, 08bch
tune11: mov e, m
        inx h
        mov d, m
        lxi b, 17920
        call note
tune12: inx h
        mov a, m
        ora a
        jz tune13
        inr a
        rz
        jmp tune11
tune13: push h
        lxi h, 12800
        call silent
        pop h
        jmp tune12
; the tune of the defeat: every note and rest has a length
tune2:  lxi h, 09fdh
tune21: mov e, m
        inx h
        mov d, m
        inx h
        push h
        mov a, m
        lxi b, 448
        call times
        mov b, h
        mov c, l
        call note
        pop h
tune22: inx h
        mov a, m
        ora a
        jz tune23
        inr a
        rz
        jmp tune21
tune23: inx h
        push h
        mov a, m
        lxi b, 299
        call times
        call silent
        pop h
        jmp tune22
; the shot: the period grows from 0A10 to 3E3D
shot:   push b
        lxi d, 0a10h
shot1:  push d
        lxi b, 1632
        call note
        pop d
        inr d
        mov e, d
        inr d
        mov a, d
        cpi 40h
        jc shot1
        pop b
        ret
${NOTE_DATA}`;

// «Голубые береты» start again after every attempt without clearing the stack, and
// after a few dozen attempts it reached the variables of the monitor.
const restart = (routine: string, next: string): string => `
boot:   lxi sp, 76cfh
        call ${routine}
        jmp ${next}
`;
const RESTART = "стек сбрасывается при каждом запуске, без сдвига текста для Партнёра";

// A sound that the timer played while the game went on is a short tone here.
const BLIP = `
; period in A
blipa:  sta period
; period * 16 + 256 turns of 24 ticks: two waves or more
blip:   push h
        push d
        lda period
        mov l, a
        mvi h, 0
        dad h
        dad h
        dad h
        dad h
        xchg
        inr d
        call tonede
        pop d
        pop h
        ret
`;

// The timer got a new period many times a second: the pitch slides up.
const SWEEP = `
; HL = period in ticks, below 3100h; was 1 tick less every 54 ticks, down to 0.
; On the screens of these games the DMA leaves the program 0.62 of the ticks.
sweep:  push b
        mvi b, 0
sweep1: mov a, b
        xri 1
        mov b, a
        jz sweep2
        ei
        jmp sweep3
sweep2: di
sweep3: mov a, h        ; half a wave is H * 4 + L / 64 turns of 20 ticks
        add a
        add a
        mov c, a
        mov a, l
        rlc
        rlc
        ani 3
        add c
        sui 10          ; the rest of the loop
        jz sweep4
        jnc sweep5
sweep4: mvi a, 1
sweep5: mov c, c
        dcr a
        jnz sweep5
        mov a, h        ; HL -= HL / 256 + HL / 512 + 1
        rrc
        ani 7fh
        add h
        inr a
        mov c, a
        mov a, l
        sub c
        mov l, a
        jnc sweep6
        dcr h
        jm sweep7
sweep6: mov a, h
        ora a
        jnz sweep1
sweep7: di
        pop b
        ret
`;

// «Бородино»: the troops were card suits of the second character set, which the RK doesn't have.
const BORODINO = `${NOTE}
; D = the low byte of the period, E = the high one
tune:   mov a, d
        mov d, e
        mov e, a
        lxi b, 18432
        jmp note
; B random moves of the speaker: the timer got a random period as often
noise:  call 1003h
        mov a, l
        rrc
        jc noise1
        di
        jmp noise2
noise1: ei
noise2: dcr b
        jnz noise
        di
        ret
; the timer hummed while a regiment was moved, L = its number
hum:    mov a, l
        rlc
        rlc
        ani 3
        adi 8
        jmp blipa
; the table of the soldiers, four bytes each, with the symbols of the RK
units:  mvi a, 0ffh     ; the orders are in Russian
        sta 7606h
        call 1a9eh
        lxi h, 100h
units1: mov a, m
        cpi 0feh
        rz
        sui 10h
        cpi 6
        jnc units2
        push h
        lxi h, symbols
        add l
        mov l, a
        mov a, h
        aci 0
        mov h, a
        mov a, m
        pop h
        mov m, a
units2: inx h
        inx h
        inx h
        inx h
        jmp units1
; was CALL F812: on the RK it says yes after 21 polls, a second here. Only the keys
; the battle knows: F2, F3, F4 and TAB
status: call 0f81bh
        sta order
        cpi 9
        jz status1
        dcr a
        cpi 3
        jc status1
        xra a
        ret
status1: mvi a, 0ffh
        ret
; was CALL F803
ordered: call 0f81bh
        inr a
        jnz ordered
        lda order
        ret
order:  db 0
symbols: db 0eh, 1dh, 2bh, 23h, 26h, 58h
${BLIP}${NOTE_DATA}`;

const TROOPS: [addresses: number[], was: number, now: number][] = [
    [[0x1e4f, 0x1efd, 0x2900, 0x1998], 0x10, 0x0e],
    [[0x1e55, 0x1ef2, 0x19a4], 0x11, 0x1d],
    [[0x1e5b, 0x1ed4, 0x1ef7, 0x1f14, 0x1f23, 0x2b75, 0x19b0], 0x12, 0x2b],
    [[0x1e61, 0x1ed9, 0x1efa, 0x1f26, 0x2b7a, 0x19ca], 0x13, 0x23],
    [[0x1e6d, 0x1ede, 0x1eec, 0x1f1a, 0x19d8], 0x14, 0x26],
    [[0x1e67, 0x1ee3, 0x1eef, 0x1f1d, 0x19bd], 0x15, 0x58],
];

const NO_F5 = "Ф4 вместо Ф5, которой на РК нет";
const GATE_ON = "звук включить";
const GATE_OFF = "звук выключить";
const NO_TIMER = "таймер не нужен";
const TONE = "задержка со звуком";
const SHORT = "короткий звук";
const RESET = "стек сбрасывается";

// The S-Pat games write to the timer and to the speaker port with OUT: DA is D802, C2 is C002.
const out = (on: number[], off: number[], timer: number[]): ManualPatch[] => [
    ...on.map((address) => ({ address, was: "D3 C2", now: "FB 00", note: GATE_ON })),
    ...off.map((address) => ({ address, was: "D3 C2", now: "F3 00", note: GATE_OFF })),
    ...timer.map((address) => ({ address, was: "D3 DA", now: "00 00", note: NO_TIMER })),
];

const hex = (value: number): string => value.toString(16).toUpperCase().padStart(2, "0");

export const GAMES: MikroshaGame[] = [
    {
        name: "boks",
        turn: 91,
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
    { name: "powerboat", turn: 91 },
    {
        name: "ring",
        turn: 84,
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
        turn: 84,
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
    { name: "speed", turn: 84 },
    {
        name: "superalx",
        turn: 84,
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
        turn: 84,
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
    { name: "jump-fk", turn: 84 },
    { name: "peshera" },
    {
        name: "pit",
        turn: 84,
        manual: [{ address: 0x0556, was: "CD D9 03", now: "CD tonebc", note: "задержка со звуком" }],
    },
    {
        name: "planeta",
        turn: 84,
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
    {
        name: "karate",
        partner: true,
        end: 0x0d0f,
        extra: KARATE,
        manual: [
            { address: 0x0043, was: "3E 36 32 03 DE", now: "00 00 00 00 00", note: "режим таймера" },
            { address: 0x0076, was: "3E 80 32 01 C8", now: "00 00 00 00 00", note: "порт Микроши" },
            {
                address: 0x0084,
                was: "CD 7C 08 3E 03 32 03 D9",
                now: "CD tune1 00 00 00 00 00",
                note: "мелодия приказа",
            },
            { address: 0x05e9, was: "FB", now: "5D", note: "заставка не пишет дальше экрана, в порты" },
            { address: 0x05f0, was: "3E 00 32 01 C8", now: "3E 00 00 00 00", note: "порт Микроши" },
            { address: 0x0818, was: "CD 6F 0A", now: "CD shot", note: "звук выстрела" },
            {
                address: 0x0b74,
                was: "CD BD 09 3E 03 32 03 D9",
                now: "CD tune2 00 00 00 00 00",
                note: "мелодия поражения",
            },
        ],
    },
    {
        name: "perelet",
        partner: true,
        end: 0x1600,
        extra: restart("10aah", "0003h"),
        manual: [{ address: 0x0000, was: "CD 01 16", now: "C3 boot", note: RESTART }],
    },
    {
        name: "shahta",
        partner: true,
        end: 0x39ff,
        extra: restart("0686h", "0003h"),
        manual: [
            { address: 0x0000, was: "CD 3D 3A", now: "C3 boot", note: RESTART },
            { address: 0x0005, was: "CD 32 3A", now: "CD 09 F8", note: "вывод символа" },
            { address: 0x05b8, was: "CD 32 3A", now: "CD 09 F8", note: "вывод символа" },
            { address: 0x0692, was: "CD 32 3A", now: "CD 09 F8", note: "вывод символа" },
            { address: 0x0b32, was: "CD 32 3A", now: "CD 09 F8", note: "вывод символа" },
            { address: 0x1277, was: "CD 32 3A", now: "CD 09 F8", note: "вывод символа" },
            { address: 0x17ac, was: "CD 32 3A", now: "CD 09 F8", note: "вывод символа" },
        ],
    },
    {
        name: "shtab",
        partner: true,
        end: 0x2cd0,
        extra: restart("08d2h", "0060h"),
        manual: [
            { address: 0x0000, was: "C3 D1 2C", now: "C3 boot", note: RESTART },
            { address: 0x005d, was: "CD D2 08", now: "C3 boot", note: "стек сбрасывается после попытки" },
        ],
    },
    {
        name: "faraon",
        extra: `
; The keys of both players, read straight from the matrix of the RK: BC = the step
; on the screen for the key that is down, or 0
arrows: mvi a, 0fdh
        call line
        rlc             ; down, right, up, left
        lxi b, 78
        rnc
        rlc
        lxi b, 1
        rnc
        rlc
        lxi b, -78
        rnc
        rlc
        lxi b, -1
        rnc
        lxi b, 0
        ret
letters: mvi a, 0bfh
        call line
        lxi b, -78
        ani 4           ; R
        rz
        mov a, d
        lxi b, -1
        rrc             ; P
        rnc
        mvi a, 0dfh
        call line
        lxi b, 1
        rlc             ; O
        rnc
        mvi a, 7fh
        call line
        lxi b, 78
        rlc             ; space
        rnc
        lxi b, 0
        ret
line:   sta 8000h
        lda 8001h
        mov d, a
        ret
; C slides of 31 tones, each a click of the speaker up and then a rest
slide:  push h
        push d
slide1: mvi a, 20h
slide2: dcr a
        jz slide3
        sta period
        push psw
        lxi d, 104
        call tonede
        mvi a, 10h
        rst 1
        pop psw
        jmp slide2
slide3: dcr c
        jnz slide1
        pop d
        pop h
        ret
; Every new maze left four bytes on the stack, and after some forty of them it
; reached the variables of the game at 75F4
start:  lxi sp, 76cfh
        xra a
        sta 75fch
        jmp 1ec5h
; An explosion at the bottom wall goes two rows below the screen, and the RK has the
; keyboard there
blast:  lda 75f9h
store:  push psw
        mov a, h
        cpi 80h
        jnc store1
        pop psw
        mov m, a
        ret
store1: pop psw
        ret
unblast: pop psw
        call store
        inx h
        dcr e
        jnz unblast
        jmp 0a1h
`,
        manual: [
            { address: 0x0030, was: "E5 21 02", now: "C3 slide", note: "звук" },
            { address: 0x0075, was: "3A F9 75 77", now: "CD blast 00", note: "взрыв не пишет ниже экрана" },
            { address: 0x009a, was: "F1 77 23", now: "C3 unblast", note: "взрыв не пишет ниже экрана" },
            { address: 0x00b0, was: "0B 11 00", now: "C3 arrows", note: "клавиши первого игрока" },
            { address: 0x00f0, was: "0B 11 00", now: "C3 letters", note: "клавиши второго игрока" },
            { address: 0x1ec0, was: "3E 00 32 FC 75", now: "C3 start 00 00", note: "сброс стека" },
            { address: 0x1ee2, was: "01 02 C0 0A", now: "CD mods 00", note: "РУС/ЛАТ" },
            { address: 0x1f40, was: "01 02 C0 0A", now: "CD mods 00", note: "СС" },
        ],
    },
    {
        name: "castle",
        turn: 79,
        gated: true,
        extra: `${BLIP}
pitch:  adi 1eh
        sta period
        ret
; every death left a return address on the stack
boot:   lxi sp, 76cfh
        lxi h, 2150h
        jmp 1103h
`,
        manual: [
            ...out(
                [0x0cb7, 0x1220, 0x1243, 0x1815],
                [0x0dc3, 0x0de1, 0x115b, 0x11b0, 0x1229, 0x124c, 0x163a, 0x1644, 0x1821],
                [0x0cb0, 0x0cb3, 0x1219, 0x121c, 0x123c, 0x123f],
            ),
            {
                address: 0x1287,
                was: "D3 DA D3 DA 3E 06 D3 C2",
                now: "CD blipa 00 00 00 00 00",
                note: "звук выстрела",
            },
            {
                address: 0x1348,
                was: "3E 06 D3 C2 3E 02 D3 DA D3 DA",
                now: "3E 02 CD blipa 00 00 00 00 00",
                note: "звук попадания",
            },
            { address: 0x1100, was: "21 50 21", now: "C3 boot", note: RESET },
            { address: 0x172b, was: "3E 06 D3 C2", now: "CD blip 00", note: "звук падения" },
            { address: 0x178c, was: "C6 1E D3 DA C9", now: "C3 pitch 00 00", note: "высота звука падения" },
        ],
    },
    {
        name: "wayhell",
        turn: 79,
        gated: true,
        extra: `${BLIP}${SWEEP}
; the period B000 -> 3000 in steps of 16, 72 ticks each: lower by 1/16
rumble: push b
        push d
        lxi b, 0b000h
rumb1:  mov a, c
        xri 1
        mov c, a
        jz rumb2
        ei
        jmp rumb3
rumb2:  di
rumb3:  mov l, b
        mvi h, 0
        dad h
rumb4:  dcx h           ; 40 ticks a turn
        nop
        nop
        nop
        nop
        mov a, h
        ora l
        jnz rumb4
        mov a, b
        rrc
        rrc
        rrc
        rrc
        ani 0fh
        inr a
        mov e, a
        mov a, b
        sub e
        mov b, a
        cpi 30h
        jnc rumb1
        di
        pop d
        pop b
        ret
; was LHLD D800
rndhl:  call rnd
        lhld seed
        ret
; every death and every new maze left a return address on the stack
boot:   lxi sp, 76cfh
        lxi h, 0ae0h
        jmp 0301h
`,
        manual: [
            ...out(
                [0x0991, 0x09dc, 0x09ff],
                [0x0129, 0x0357, 0x0997, 0x09ea, 0x0a0d],
                [0x09df, 0x09e2, 0x0a02, 0x0a05],
            ),
            {
                address: 0x0118,
                was: "3E FF D3 C2 7E D3 DA 7E D3 DA 01 00 06 CD 84 00",
                now: "7E 32 period 01 00 06 CD tonebc 00 00 00 00 00 00",
                note: "нота",
            },
            { address: 0x02fe, was: "21 E0 0A", now: "C3 boot", note: RESET },
            { address: 0x0304, was: "2A 00 D8", now: "CD rndhl", note: "случайное число" },
            { address: 0x0346, was: "CD EA FE", now: "CD key", note: "код клавиши" },
            { address: 0x04b2, was: "CD EA FE", now: "CD key", note: "код клавиши" },
            {
                address: 0x04d6,
                was: "D3 DA D3 DA 3E FF D3 C2 C9",
                now: "C3 blipa 00 00 00 00 00 00",
                note: "звук шага",
            },
            { address: 0x09a8, was: "3E 06 D3 C2", now: "C3 sweep 00", note: "звук меняет высоту" },
            { address: 0x09bf, was: "3E FF D3 C2", now: "C3 rumble 00", note: "звук меняет высоту" },
        ],
    },
    {
        name: "mirage91",
        turn: 79,
        gated: true,
        extra: `${BLIP}${SWEEP}
; H is random: half a wave of H * 128 ticks, counted in calls 200 ticks apart
noise:  lda wait
        dcr a
        sta wait
        rnz
        mov a, h
        rrc
        ani 7fh
        inr a
        sta wait
        rrc
        jc noise1
        di
        ret
noise1: ei
        ret
wait:   db 1
`,
        manual: [
            ...out([0x13e4], [0x11fa, 0x13ec, 0x15b5], []),
            { address: 0x11e7, was: "3E 06 D3 C2", now: "00 00 00 00", note: NO_TIMER },
            { address: 0x11ef, was: "D3 DA D3 DA", now: "CD noise 00", note: "шум взрыва" },
            { address: 0x1200, was: "3E 06 D3 C2", now: "C3 sweep 00", note: "звук меняет высоту" },
            {
                address: 0x1340,
                was: "D3 DA D3 DA 3E 06 D3 C2",
                now: "CD blipa 00 00 00 00 00",
                note: SHORT,
            },
            { address: 0x152c, was: "3E 06 D3 C2", now: "00 00 00 00", note: NO_TIMER },
            { address: 0x1538, was: "D3 DA D3 DA", now: "CD blipa 00", note: SHORT },
        ],
    },
    {
        name: "ambush",
        // The title is erased where it was drawn; the tape has two wrong bytes here.
        manual: [
            { address: 0x0c70, was: "2A DF D5", now: "2A D0 15", note: "испорченный адрес: где стирать название" },
        ],
    },
    {
        name: "cybernoid",
        extra: `
; was DCX H / MOV A, H / CPI 0 / JZ / JMP: 37 ticks a turn
tone37: push h
        call tonehl
        pop h
        mov a, h
        ora a
        rar
        mov h, a
        mov a, l
        rar
        mov l, a
        jmp tonehl
shot:   lxi h, 60
        jmp tonehl
; The pictures run past the screen to 8000 and up: the Mikrosha has nothing
; there, the RK86 has the keyboard port.
plot:   jz 020bh
        call store
        jmp 01f7h
store:  push psw
        mov a, h
        ora a
        jm store1
        pop psw
        mov m, a
        inx h
        ret
store1: pop psw
        inx h
        ret
put:    call store
        xchg
        inx h
        ret
fill:   push psw
        mov a, b
        call store
        pop psw
        cpi 1
        ret
; every step left a return address on the stack
loop:   lxi sp, 76cfh
        lda 7ff5h
        jmp 0ff8h
`,
        manual: [
            { address: 0x0184, was: "77 23 EB 23", now: "CD put 00", note: "не писать выше 7FFF" },
            { address: 0x0193, was: "70 23 FE 01", now: "CD fill 00", note: "не писать выше 7FFF" },
            { address: 0x01f2, was: "CA 0B 02 77 23", now: "C3 plot 00 00", note: "не писать выше 7FFF" },
            { address: 0x0214, was: "32 03 C0", now: "00 00 00", note: "ВВ55 «Микроши»" },
            { address: 0x0ff5, was: "3A F5 7F", now: "C3 loop", note: RESET },
            { address: 0x147e, was: "CD 6B 10", now: "CD shot", note: TONE },
            {
                address: 0x205d,
                was: "2B 7C FE 00 CA 67 20 C3 5D 20",
                now: "CD tone37 00 00 00 00 00 00 00",
                note: "нота",
            },
        ],
    },
    { name: "robo", turn: 84 },
    {
        name: "rojer",
        extra: `
; was CALL 128C: 768 turns of 32 ticks
buzz:   lxi b, 1024
        jmp tonebc
`,
        manual: [
            { address: 0x13db, was: "0B 78 FE 00 C2 DB 13", now: "CD tonebc 00 00 00 00", note: "нота" },
            { address: 0x150b, was: "CD 8C 12", now: "CD buzz", note: TONE },
            { address: 0x1a5c, was: "2B 7C FE 00 C2 5C 1A", now: "CD tonehl 00 00 00 00", note: TONE },
        ],
    },
    {
        name: "buble",
        turn: 84,
        extra: `
; was CALL 02EF: 31 ticks a turn
tone31: push h
        mov h, b
        mov l, c
        mov a, b        ; BC += BC / 4
        rrc
        rrc
        ani 3fh
        mov b, a
        mov a, h
        rrc
        rrc
        ani 0c0h
        mov c, a
        dad b
        mov b, h
        mov c, l
        pop h
        jmp tonebc
`,
        manual: [{ address: 0x0492, was: "CD EF 02", now: "CD tone31", note: TONE }],
    },
    {
        name: "looksharp",
        turn: 84,
        extra: `${BLIP}
; was CALL 061B: 25245 ticks
step:   push d
        lxi d, 1052
        call tonede
        pop d
        ret
`,
        manual: [
            { address: 0x03bb, was: "CD 1B 06", now: "CD step", note: TONE },
            { address: 0x0402, was: "CD 1B 06", now: "CD step", note: TONE },
            { address: 0x05cc, was: "32 02 C0", now: "CD blip", note: SHORT },
            // The right man ran with «/» and «Ъ», a key the RK doesn't have: now «.» and «/».
            { address: 0x04dc, was: "3E 80", now: "3E 40", note: "правый человечек влево: «.» вместо «/»" },
            { address: 0x04e7, was: "06 80", now: "06 08", note: "правый человечек вправо: «/» вместо «Ъ»" },
            { address: 0x0200, was: "2F", now: "2E", note: "текст: «.»" },
            { address: 0x0208, was: "7F", now: "2F", note: "текст: «/»" },
        ],
    },
    {
        name: "starrysky",
        turn: 84,
        extra: BLIP,
        manual: [
            { address: 0x0ad1, was: "32 02 C0", now: "CD blip", note: SHORT },
            { address: 0x0b03, was: "32 02 C0", now: "CD blip", note: SHORT },
        ],
    },
    { name: "jokey" },
    { name: "almaz" },
    { name: "scorpion" },
    {
        name: "nlo",
        // every lost attempt and every new field left a few bytes on the stack
        extra: `
field:  lxi sp, 76cfh
        lxi h, 78cfh
        jmp 44eh
`,
        manual: [
            { address: 0x044b, was: "21 CF 78", now: "C3 field", note: RESET },
            { address: 0x0530, was: "FE 04", now: "FE 03", note: NO_F5 },
            { address: 0x02e8, was: "46 35", now: "46 34", note: NO_F5 },
        ],
    },
    {
        name: "lovushka",
        manual: [{ address: 0x0570, was: "7F", now: "27", note: "знак «Ъ», которого нет в шрифте" }],
    },
    {
        name: "kamnehav",
        // The man went off the screen: up, into the variables of the monitor, and down, where the RK has its ports.
        extra: `
bounds: mov a, h
        cpi 77h
        jc bounds1
        cpi 7fh
        jc 3346h
        jnz stop
        mov a, l
        cpi 0f4h
        jc 3346h
stop:   mvi a, 2
        ret
; the top: fresh air, and the end when the stone eater is caught
bounds1: call 3336h
        push psw
        mov a, h
        cpi 76h
        jnz bounds2
        mov a, l
        cpi 0d0h
        jc bounds2
        pop psw
        ret
bounds2: pop psw
        jmp stop
`,
        manual: [{ address: 0x3330, was: "7C FE 77", now: "C3 bounds", note: "человек не выходит за экран" }],
    },
    {
        name: "borodino",
        extra: BORODINO,
        manual: [
            {
                address: 0x13f8,
                was: "3E B6 32 03 D8 21 02 D8 72 73 3A 02 C0 F6 06 32 02 C0 01 00 30 0B 78 B1 C2 0D 14 3A 02 C0 E6 F9 32 02 C0",
                now: "CD tune C3 1B 14 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00",
                note: "нота мелодии",
            },
            {
                address: 0x1d99,
                was: "3A 02 C0 F6 06 32 02 C0 CD 03 10 7C E6 07 C6 00 67 3E B6 32 03 D8 7D 32 02 D8 7C 32 02 D8 05 C2 A1 1D 3A 02 C0 E6 F9 32 02 C0",
                now: "CD noise C3 C3 1D 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00",
                note: "шум взрыва",
            },
            {
                address: 0x2ae5,
                was: "3A 02 C0 F6 06 32 02 C0 CD 03 10 7C E6 03 67 3E B6 32 03 D8 7D 32 02 D8 7C 32 02 D8 05 C2 ED 2A 3A 02 C0 E6 F9 32 02 C0",
                now: "CD noise C3 0D 2B 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00",
                note: "шум выстрела",
            },
            {
                address: 0x2853,
                was: "3A 02 C0 F6 06 32 02 C0",
                now: "00 00 00 00 00 00 00 00",
                note: "гудок боя, здесь он короткий",
            },
            { address: 0x285c, was: "CD D0 1D", now: "CD hum", note: "гудок боя" },
            { address: 0x2872, was: "3A 02 C0 E6 F9 32 02 C0", now: "00 00 00 00 00 00 00 00", note: "гудок боя" },
            { address: 0x1ebd, was: "CD D0 1D", now: "00 00 00", note: "гудок боя" },
            { address: 0x2c03, was: "CD D0 1D", now: "00 00 00", note: "гудок боя" },
            { address: 0x1ad0, was: "CD 12 F8", now: "CD status", note: "нажата ли клавиша" },
            { address: 0x1ad6, was: "CD 03 F8", now: "CD ordered", note: "какая клавиша нажата" },
            { address: 0x280c, was: "CD 9E 1A", now: "CD units", note: "знаки РК вместо второго набора символов" },
            {
                address: 0x3178,
                was: "6B 61 72 74 6F 7E 6E 79 68 20 6D 61 73 74 65 6A 20 69 20 64 72 75 67 69 65 20 73 69 6D 77 6F 6C 79 20 69 7A 20 77 74 6F 72 6F 67 6F 20 6E 61 62 6F 72 61",
                now: "72 61 64 69 6F 2D 38 36 72 6B 20 3A 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20 20",
                note: "правила: какой знак у войск",
            },
            {
                address: 0x31ae,
                was: "6B 6F 6D 70 78 60 74 65 72 61 20 3A",
                now: "20 20 20 20 20 20 20 20 20 20 20 20",
                note: "правила: какой знак у войск",
            },
            { address: 0x31d7, was: "7E 65 72 77 69", now: "2B 20 20 20 20", note: "правила: какой знак у войск" },
            { address: 0x31f9, was: "70 69 6B 69", now: "23 20 20 20", note: "правила: какой знак у войск" },
            { address: 0x326a, was: "62 75 62 69", now: "58 20 20 20", note: "правила: какой знак у войск" },
            {
                address: 0x328b,
                was: "6B 72 65 73 74 69",
                now: "26 20 20 20 20 20",
                note: "правила: какой знак у войск",
            },
            { address: 0x1afa, was: "FE 04", now: "FE 03", note: NO_F5 },
            { address: 0x2db6, was: "46 33", now: "46 34", note: "правила: русские — Ф4, французы — Ф3" },
            { address: 0x2dc7, was: "46 35", now: "46 33", note: "правила: русские — Ф4, французы — Ф3" },
            { address: 0x3d94, was: "46 35", now: "46 34", note: NO_F5 },
            ...TROOPS.flatMap(([addresses, was, now]) =>
                addresses.map((address) => ({
                    address: address + 1,
                    was: hex(was),
                    now: hex(now),
                    note: "знаки РК вместо второго набора символов",
                })),
            ),
        ],
    },
];
