// The Apogey BK-01 games that tools/build_apogey.ts ports to the Radio-86RK.

export interface ManualPatch {
    address: number;
    was: string;
    // Hex bytes, or the name of a label in shim.asm or `extra` (two bytes, low first).
    now: string;
    note: string;
}

export interface ApogeyGame {
    name: string;
    // Code that the walk from the start address doesn't reach.
    entries?: number[];
    // Instructions that look like they hold a screen address but don't.
    keep?: number[];
    // Words in the data that are screen addresses: one, or a table from..to.
    words?: (number | [number, number])[];
    // The VI53 channel that is heard, 0 unless given.
    channel?: number;
    // The part of the time the DMA leaves to the program on the game's screen, 0.737 unless given.
    share?: number;
    // Memory the Apogey version uses and the RK doesn't have free.
    move?: { from: number; to: number; size: number };
    // The program copies itself up by this much and runs there.
    image?: number;
    manual?: ManualPatch[];
    // More i8080 code for this game only, assembled after shim.asm.
    extra?: string;
}

export const GAMES: ApogeyGame[] = [
    {
        name: "badroad",
        share: 0.695,
        keep: [0x016d],
        words: [
            [0x005f, 0x00a3],
            [0x0c74, 0x0c80],
        ],
        channel: 2,
        move: { from: 0x74ff, to: 0x6aff, size: 0x0b01 },
        manual: [
            { address: 0x015b, was: "FE 80", now: "FE 76", note: "экран ниже ячеек МОНИТОРа" },
            { address: 0x018b, was: "36 4A 36 75", now: "36 4A 36 6B", note: "экран ниже ячеек МОНИТОРа" },
            { address: 0x00ea, was: "21 00 EC 7E 86", now: "CD rnd 00 00", note: "случайное число" },
            { address: 0x0af9, was: "32 02 C0", now: "00 00 00", note: "лишняя запись" },
        ],
    },
    { name: "battlesh", share: 0.671, keep: [0x0094, 0x00a1, 0x00a4, 0x016f, 0x01dd] },
    { name: "buckrog" },
    {
        name: "crocet",
        share: 0.671,
        manual: [
            {
                address: 0x05e1,
                was: "32 00 EC 23 00 5E 56 1B 7A B3 C2 E8 05 23 3E 02 32 00 EC AF 32 00 EC",
                now: "CD crnote 23 00 5E 56 CD tonede 00 00 00 23 00 00 00 00 00 00 00 00 00",
                note: "нота",
            },
        ],
        extra: `
; 05E0 stays: the game writes 7E or C9 there to turn the sound on or off.
; A is the high byte of the counter, 1 is the pause between two notes
crnote: push psw
        xra a
        sta flip
        call count
        pop psw
        cpi 2
        jnc count
        mvi a, 0ffh
        jmp count
`,
    },
    {
        name: "digger",
        channel: 2,
        move: { from: 0xc050, to: 0x4220, size: 0x0145 },
        manual: [
            {
                address: 0x4356,
                was: "21 03 EC 36 3E 36 7E 36 BE",
                now: "CD silence 00 00 00 00 00 00",
                note: "выключить звук",
            },
            { address: 0x1765, was: "3E 06 32 02 EC CD 79 17", now: "00 00 00 00 00 CD dgnote", note: "нота" },
            { address: 0x4200, was: "21 20 42", now: "C3 00 0B", note: "без драйвера экрана Апогея" },
            { address: 0x4283, was: "F5 C5 D5", now: "C3 09 F8", note: "вывод символа" },
            { address: 0x431f, was: "7E B7 C8", now: "C3 18 F8", note: "вывод строки" },
            { address: 0x426e, was: "F5 0F 0F", now: "C3 15 F8", note: "вывод байта" },
            { address: 0x4329, was: "21 01 EF", now: "C3 2D F8", note: "запуск экрана" },
        ],
        extra: `
; the delay at 1779 counts B * 7800 ticks
dgnote: push b
        mov a, b
        ora a
        lxi b, 325
        cnz tonen
        pop b
        ret
`,
    },
    { name: "froggi15", share: 0.721 },
    { name: "gorodki", words: [[0x1113, 0x1115]] },
    {
        name: "kolobok",
        keep: [0x17f5],
        manual: [{ address: 0x25db, was: "C3 67 FF", now: "C3 6C F8", note: "выход в МОНИТОР" }],
    },
    { name: "landmine", share: 0.671 },
    {
        name: "life1",
        move: { from: 0xa000, to: 0x1000, size: 0x1000 },
        manual: [
            {
                address: 0x01ea,
                was: "21 00 05 7D 32 00 EC 7C 32 00 EC 2B 7C B5 C2 ED 01",
                now: "CD chirp 00 00 00 00 00 00 00 00 00 00 00 00 00 00",
                note: "короткий звук",
            },
        ],
    },
    {
        name: "liqsky",
        share: 0.671,
        manual: [
            { address: 0x014e, was: "D3 EC D3 EC 3C CA 58 01", now: "CD lqnote C3 48 01 00 00", note: "нота" },
            { address: 0x016b, was: "D3 EC", now: "00 00", note: "таймер" },
            { address: 0x017a, was: "D3 EC", now: "00 00", note: "таймер" },
            { address: 0x0197, was: "D3 EC D3 EC", now: "00 00 00 00", note: "таймер" },
            { address: 0x01a5, was: "D3 EC", now: "00 00", note: "таймер" },
            { address: 0x018d, was: "CD 07 19", now: "00 00 00", note: "таймер" },
            { address: 0x0256, was: "DB ED", now: "DB 81", note: "клавиатура: чтение" },
            { address: 0x029e, was: "DB ED", now: "DB 81", note: "клавиатура: чтение" },
            { address: 0x06a0, was: "DB EC", now: "3E 5A", note: "случайное число" },
            { address: 0x06a8, was: "3E ED D3 EC", now: "00 00 00 00", note: "таймер" },
            { address: 0x06b0, was: "D3 EC D3 EC D3 ED D3 ED", now: "00 00 00 00 00 00 00 00", note: "таймер" },
        ],
        extra: `
; A = the counter, the next byte = how long, (15Eh) = how many times 15 ticks
lqnote: push b
        mov b, a
        call count
        mov a, b
        call count
        lda 15eh
        ora a
        rar
        mov c, a
        ora a
        rar
        ora a
        rar
        add c
        jnz lqn1
        mvi a, 160      ; zero was 256 times
lqn1:   mov c, a
        mvi b, 0
        inx h
        mov a, m
        ora a
        cnz tonen
        pop b
        ret
`,
    },
    {
        name: "marafon",
        words: [0x0d80, 0x0e00, 0x0e40, 0x0e80, 0x0ec0, 0x0f00, 0x0f0b, 0x0f20, 0x0f43],
        manual: [
            { address: 0x0680, was: "62", now: "63", note: "испорченный байт: адрес вызова" },
            { address: 0x045e, was: "3A 26 00", now: "C3 up", note: "не улетать выше экрана" },
            { address: 0x0478, was: "3A 26 00", now: "C3 down", note: "не улетать ниже экрана" },
            { address: 0x042d, was: "EE", now: "7E", note: "испорченный байт: вычитание очков" },
            {
                address: 0x058c,
                was: "2B 36 20 19 36 20 19 36 20",
                now: "CD wipe 00 00 00 00 00 00",
                note: "ниже экрана не писать",
            },
            { address: 0x0270, was: "02 23 7E", now: "CD draw", note: "ниже экрана не писать" },
            { address: 0x02c2, was: "3E 20 02 23 7E", now: "CD erase 00 00", note: "ниже экрана не писать" },
            { address: 0x06ce, was: "19 7E FE 20", now: "CD below 00", note: "ниже экрана пусто" },
            { address: 0x06d6, was: "36 4F 3E 20 02", now: "CD fall 00 00", note: "ниже экрана не писать" },
            { address: 0x06fe, was: "19 36 20", now: "CD next20", note: "ниже экрана не писать" },
            { address: 0x0702, was: "36 20 19 36 20", now: "CD both20 00 00", note: "ниже экрана не писать" },
            { address: 0x0730, was: "36 20 3E 20 02", now: "CD two20 00 00", note: "ниже экрана не писать" },
        ],
        extra: `
; the picture ends at 7FF3h and the ports begin at 8000h, on the Apogey there was RAM
; 27h holds the helicopter's place on the screen: it could fly off the picture
; over the monitor's variables
up:     lda 28h
        cpi 78h
        rc
        lda 26h
        jmp 461h
down:   lda 28h
        cpi 7fh
        rnc
        lda 26h
        jmp 47bh
erase:  mvi a, 20h
draw:   call putbc
        inx h
        mov a, m
        ret
putbc:  push psw
        mov a, b
        ral
        jc putbc1
        pop psw
        stax b
        ret
putbc1: pop psw
        ret
puthl:  push psw
        mov a, h
        ral
        jc putbc1
        pop psw
        mov m, a
        ret
below:  dad d
        mov a, h
        ral
        mvi a, 0
        jc below1
        mov a, m
below1: cpi 20h
        ret
fall:   mvi a, 4fh
        call puthl
        mvi a, 20h
        jmp putbc
both20: mvi a, 20h
        call puthl
next20: dad d
        push psw
        mvi a, 20h
        call puthl
        pop psw
        ret
wipe:   dcx h
        mvi a, 20h
        call puthl
        dad d
        call puthl
        dad d
        jmp puthl
two20:  mvi a, 20h
        call puthl
        jmp putbc
`,
    },
    { name: "mars-bk", keep: [0x04bf] },
    {
        name: "mirage",
        share: 0.671,
        manual: [
            { address: 0x013e, was: "11 60 00", now: "C3 chirp", note: "короткий звук" },
            { address: 0x015c, was: "3E FF 06", now: "C3 noise", note: "выстрел" },
            { address: 0x0bd5, was: "1B 7A B3 C2 D5 0B", now: "CD tonede 00 00 00", note: "задержка со звуком" },
        ],
    },
    {
        name: "nim",
        manual: [
            { address: 0x00b8, was: "21 FF 03", now: "C3 chirp", note: "короткий звук" },
            {
                address: 0x05b9,
                was: "78 3D C2 BA 05 1B 7A B3 C2 B9 05",
                now: "CD nimnote 00 00 00 00 00 00 00 00",
                note: "нота",
            },
            { address: 0x10a7, was: "CD CF 00", now: "CD nimlong", note: "нота" },
        ],
        extra: `
; B * 15 + 34 ticks, DE times
nimnote: push b
        mov a, b
        ora a
        rar
        mov c, a
        ora a
        rar
        ora a
        rar
        add c
        adi 2
        mov c, a
        mvi b, 0
        mov a, e
        ora a
        cnz tonen
        pop b
        ret
nimlong: push d
        lxi d, 1000h
        call tonede
        pop d
        ret
`,
    },
    {
        name: "shashki",
        entries: [0x218a, 0x216d, 0x2257, 0x2284, 0x2313, 0x2372, 0x2381, 0x224d, 0x06b4, 0x06f6],
        keep: [0x2167],
        image: 0x5000,
    },
    {
        name: "shturm",
        manual: [
            { address: 0x1333, was: "1E 04 C1", now: "C3 sprite", note: "ниже экрана не писать" },
            {
                address: 0x1506,
                was: "36 1C 11 4E 00 19 36 17",
                now: "CD stone 00 00 00 00 00",
                note: "ниже экрана не писать",
            },
        ],
        extra: `
; the picture ends at 7FF3h and the ports begin at 8000h, on the Apogey there was RAM
sprite: sta spra
        mvi e, 4
spr1:   pop b
        mov a, h
        ral
        jc spr2
        mov m, c
        dcx h
        mov m, b
        dcx h
        pop b
        mov m, c
        jmp spr3
spr2:   dcx h
        dcx h
        pop b
spr3:   dcx sp
        lxi b, 50h
        dad b
        dcr e
        jnz spr1
        lda spra
        jmp 1345h
spra:   db 0
stone:  lxi d, 4eh
        mvi a, 1ch
        call stone1
        dad d
        mvi a, 17h
stone1: push b
        mov b, a
        mov a, h
        ral
        jc stone2
        mov m, b
stone2: pop b
        ret
`,
    },
    {
        name: "spbattle",
        manual: [
            { address: 0x505e, was: "EB 77 23", now: "CD blit", note: "вне экрана не писать" },
            { address: 0x50fe, was: "19 36 2E", now: "CD star", note: "вне экрана не писать" },
            { address: 0x5104, was: "19 36 40", now: "CD planet", note: "вне экрана не писать" },
            { address: 0x511f, was: "19 36 CF", now: "CD ship", note: "вне экрана не писать" },
            { address: 0x512d, was: "19 36 24", now: "CD beam", note: "вне экрана не писать" },
        ],
        extra: `
; HL + DE may be far outside the picture: free RAM on the Apogey, the ports here
blit:   xchg
        push b
        mov b, a
        mov a, h
        ral
        jc blit1
        mov m, b
blit1:  inx h
        pop b
        ret
star:   mvi a, 2eh
        jmp dot
planet: mvi a, 40h
        jmp dot
ship:   mvi a, 0cfh
        jmp dot
beam:   mvi a, 24h
dot:    dad d
        push b
        mov b, a
        mov a, h
        ral
        jc dot1
        mov m, b
dot1:   pop b
        ret
`,
    },
    {
        name: "tarelki",
        manual: [
            { address: 0x10f0, was: "C3 50 24", now: "C3 60 13", note: "без драйвера экрана Апогея" },
            { address: 0x24b3, was: "F5 C5 D5", now: "C3 09 F8", note: "вывод символа" },
            { address: 0x254f, was: "7E B7 C8", now: "C3 18 F8", note: "вывод строки" },
            { address: 0x249e, was: "F5 0F 0F", now: "C3 15 F8", note: "вывод байта" },
        ],
    },
    {
        name: "tulpan",
        words: [0x149a, 0x149c, 0x14a2, 0x14a4],
        manual: [
            { address: 0x1100, was: "21 74 14", now: "C3 begin", note: "видимые атрибуты ВГ75" },
            { address: 0x1476, was: "8A", now: "20", note: "атрибут в надписи" },
            { address: 0x1487, was: "89", now: "20", note: "атрибут в надписи" },
        ],
        extra: `
; the picture has attributes of its own cells, so the VG75 shows them as the Apogey does
begin:  lxi h, 0c001h
        mvi m, 0
        dcr l
        mvi m, 4dh
        mvi m, 1dh
        mvi m, 99h
        mvi m, 0d3h
        inr l
        mvi m, 27h
        lxi h, 1474h
        jmp 1103h
`,
    },
    {
        name: "wood",
        manual: [
            { address: 0x0110, was: "C3 15 01", now: "C3 blocked", note: "стек не растёт у стены" },
            { address: 0x0064, was: "3E 02 32 01 ED", now: "FB 00 00 00 00", note: "звук включить" },
            { address: 0x006f, was: "3E 00 32 01 ED", now: "F3 00 00 00 00", note: "звук выключить" },
            { address: 0x00a3, was: "36 02", now: "FB 00", note: "звук включить" },
            { address: 0x00aa, was: "36 00", now: "F3 00", note: "звук выключить" },
            { address: 0x00cc, was: "36 02", now: "FB 00", note: "звук включить" },
            { address: 0x01f1, was: "36 02", now: "FB 00", note: "звук включить" },
            { address: 0x01f8, was: "36 00", now: "F3 00", note: "звук выключить" },
        ],
        extra: `
; the game jumps out of a subroutine here and never drops the return address:
; standing at a wall, the stack grows down over the program
blocked: pop h
        pop psw
        jmp 3ch
`,
    },
    {
        name: "xtro",
        share: 0.669,
        channel: 2,
        manual: [
            {
                address: 0x0b7e,
                was: "2B 3E 19 3D C2 81 0B 7C B5 C2 7E 0B",
                now: "CD xtnote 00 00 00 00 00 00 00 00 00",
                note: "нота",
            },
        ],
        extra: `
; H * 256 * 406 ticks
xtnote: push b
        lxi b, 4352
        mov a, h
        ora a
        cnz tonen
        pop b
        ret
`,
    },
];
