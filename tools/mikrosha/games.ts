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

// «Каратэ» plays real notes: both bytes of the timer's counter, the periods in ticks.
const KARATE = `
; DE = period in ticks, BC = length in 16 ticks
CYCLE   equ 131         ; ticks of a period outside its two loops
note:   push h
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
part:   db 0
sum:    db 0
half1:  dw 0
half2:  dw 0
`;

// «Голубые береты» start again after every attempt without clearing the stack, and
// after a few dozen attempts it reached the variables of the monitor.
const restart = (routine: string, next: string): string => `
boot:   lxi sp, 76cfh
        call ${routine}
        jmp ${next}
`;
const RESTART = "стек сбрасывается при каждом запуске, без сдвига текста для Партнёра";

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
];
