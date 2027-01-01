// The Partner 01.01 games that tools/build_partner.ts ports to the Radio-86RK.

export interface ManualPatch {
    address: number;
    was: string;
    // Hex bytes, or the name of a label in shim.asm or `extra` (two bytes, low first).
    now: string;
    note: string;
}

// RK symbols for a run of tiles: the first tile's code, then a symbol for each.
export type Tiles = Record<string, string>;

// How sound.asm plays music in the pauses of a game.
export interface Sound {
    // The length of a pause, in turns of 44 ticks.
    slice: number;
    // CPU ticks between two pauses.
    gap: number;
    // Pauses before the next voice sounds.
    turns: number;
}

export interface PartnerGame {
    name: string;
    // .bip: a header of start, end and entry, low byte first; .rkp: start and end, high byte first.
    format: "bip" | "rkp";
    // The last address, when what follows in the file isn't the program.
    end?: number;
    // A game for the colour card.
    card?: {
        // Where the program keeps the card's font.
        font: number;
        // Tiles that look better than their lit quarters.
        bank0?: Tiles;
        bank1?: Tiles;
        // MOV M, A and MVI M instructions that draw.
        draws?: number[];
        // The game plays notes through the card's ROM.
        sound?: Sound;
        // i8080 code for this game only, assembled after shim.asm.
        extra: string;
    };
    // i8080 code in the place of a routine the RK doesn't need.
    code?: { from: number; to: number; source: string; note: string };
    manual: ManualPatch[];
}

// The letters and digits of a bank at their own codes.
const range = (from: number, to: number): string =>
    Array.from({ length: to - from + 1 }, (_, i) => (from + i).toString(16).padStart(2, "0")).join(" ");

const DROP_LOADER = { address: 0x0100, was: "C3 07 01", now: "C3 init", note: "без загрузки шрифта в плату" };

// RST 1 and RST 2 draw
const VECTORS = `
vectors: mvi a, 0c3h
        sta 8
        sta 10h
        lxi h, put
        shld 9
        lxi h, puti
        shld 11h
        ret
`;

export const GAMES: PartnerGame[] = [
    {
        name: "aeroplan",
        format: "bip",
        card: {
            font: 0x015b,
            bank0: {
                "11": "06 11", // a bomb
                "21": "14 10 00 07 17 17 17 17 17 17 1d", // the plane
                "40": "12 16 05 10 12 16 04 16 05 13 06 07 03 13 01 11", // fire
            },
            bank1: { "20": range(0x20, 0x7e) },
            draws: [0x1185, 0x15a3, 0x15d7, 0x16c8, 0x16cb, 0x16df, 0x16e2, 0x16f2, 0x16f5],
            extra: `${VECTORS}
init:   lxi sp, 76cdh
        call vectors
        mvi c, 1fh
        call 0f809h
        call start
        jmp 11aah
title:  call 11deh
        jmp sync
clear:  call 0f809h
        jmp sync
status: call 162bh
        jmp sync
score:  call 1647h      ; the digits are text, not tiles
        push b
        mvi b, 4
        lxi h, 7fcch
        lxi d, 7fcch + PICTURE - SHADOW
score1: mov a, m
        stax d
        inx h
        inx d
        dcr b
        jnz score1
        pop b
        ret
wait:   call sync
        jmp 0f803h
`,
        },
        manual: [
            DROP_LOADER,
            { address: 0x11a3, was: "CD 2A F8", now: "CD pause", note: "задержка" },
            { address: 0x11b2, was: "CD 54 17", now: "00 00 00", note: "запись за экраном" },
            { address: 0x11ba, was: "CD DE 11", now: "CD title", note: "заставка" },
            { address: 0x1591, was: "CD 09 F8", now: "CD clear", note: "очистка экрана" },
            { address: 0x159a, was: "CD 2B 16", now: "CD status", note: "строка счёта" },
            { address: 0x16d9, was: "CD 47 16", now: "CD score", note: "счёт" },
            { address: 0x17f2, was: "CD 03 F8", now: "CD wait", note: "поздравление" },
        ],
    },
    {
        name: "nrally",
        format: "bip",
        card: {
            font: 0x075b,
            bank0: {
                "0C": "1b", // the line on the road
                "20": "00",
                "23": "17", // the title on a dark screen, not on magenta
                "2A": "2a", // obstacles: the card shows nothing here
                "2E": "00",
                "31": "04 14 14 14 14 10 06 17 17 17 17 17", // the car after a crash
                "40": "17",
                "4A": "04 14 14 14 10 06 17 14 14 14 17 11", // the car
            },
            extra: `
init:   lxi sp, 76cdh   ; a new game starts here too
        jmp 1cch
begin:  lda begun
        ora a
        rnz
        inr a
        sta begun
        jmp start
begun:  db 0
ready:  call 155h
        jmp sync

; a character of a string: attributes in it change the table
text:   stax d
        ora a
        jm text1
        push h
        mov l, a
        db 26h          ; mvi h
table:  db BANK0
        mov a, m
        lxi h, PICTURE - SHADOW
        dad d
        mov m, a
        pop h
        inx d
        inx h
        ret
text1:  ani 0ch
        cpi 0ch
        mvi a, PLAIN
        jz text2
        mvi a, BANK0
text2:  sta table
        push h
        lxi h, PICTURE - SHADOW
        dad d
        mvi m, 0
        pop h
        inx d
        inx h
        ret
letter: cpi 20h         ; trees are printed too
        jc letter1
        call same
        jmp letter2
letter1: call tile
letter2: pop h
        pop d
        ret
digit:  mov a, m
        adi 30h
        call same
        inx h
        ret
same:   stax d
        push h
        lxi h, PICTURE - SHADOW
        dad d
        mov m, a
        pop h
        ret

; 72 cells of the road move, on both screens. The game writes INX or DCX at 134
; and 135 for the direction
shift:  push h
        lhld 134h
        shld copy2
        pop h
        push h
        push d
        call copy
        pop d
        pop h
        push b
        lxi b, PICTURE - SHADOW
        dad b
        xchg
        dad b
        xchg
        pop b
        call copy
        jmp 13ah
copy:   mvi b, 48h
copy1:  ldax d
        mov m, a
copy2:  inx d
        inx h
        dcr b
        jnz copy1
        ret

; the trees on the horizon move: every tile is the next one
left:   mvi a, 3dh      ; dcr a
        jmp trees
right:  mvi a, 3ch      ; inr a
trees:  sta trees2
        lxi h, 7a7ah
        lxi d, 7a7ah + PICTURE - SHADOW
        mvi b, BANK0
trees1: mov a, m
trees2: nop
        ani 17h
        ori 10h
        mov m, a
        mov c, a
        ldax b
        stax d
        inx d
        inx h
        mov a, l
        cpi 7ah + 46h
        jnz trees1
        ret
; a post or a line of the road
mark:   stax d
        push h
        mov l, a
        mvi h, BANK0
        mov a, m
        lxi h, PICTURE - SHADOW
        dad d
        mov m, a
        pop h
        mov a, m
        add e
        mov e, a
        rnc
        inr d
        ret
rock:   inx d
        push psw
        call tile
        pop psw
        dcr b
        ret
tile:   stax d
        push h
        mov l, a
        mvi h, BANK0
        mov a, m
        lxi h, PICTURE - SHADOW
        dad d
        mov m, a
        pop h
        ret

; the line on the road, but not below the screen
line:   mvi c, 0ch
        call line1
        mvi c, 0dh
        call line1
        mvi c, 4
line1:  dad d
        mov a, h
        cpi 80h
        rnc
        mov m, c
        ret
; drawing takes longer here, so the pause after it is shorter
lag:    cpi 4
        rc
        dcr a
        jmp 4a6h

; was CALL FE4D: a click, BC * 24 ticks long
click:  ei
click1: dcx b
        mov a, b
        ora c
        jnz click1
        di
        ret
`,
        },
        manual: [
            { address: 0x0000, was: "C3 CC 01", now: "C3 init", note: "стек" },
            { address: 0x00b6, was: "CD 4D FE", now: "CD click", note: "звук" },
            {
                address: 0x0130,
                was: "06 48 1A 77 13 23 05 C2 32 01",
                now: "C3 shift 77 13 23 05 C2 32 01",
                note: "сдвиг дороги",
            },
            { address: 0x01d1, was: "CD 00 07", now: "CD begin", note: "без загрузки шрифта в плату" },
            {
                address: 0x0242,
                was: "19 36 0C 19 36 0D 19 36 04",
                now: "CD line 00 00 00 00 00 00",
                note: "запись за экраном",
            },
            { address: 0x0282, was: "CD 55 01", now: "CD ready", note: "первый кадр" },
            { address: 0x02a4, was: "CD 4D FE", now: "CD click", note: "звук" },
            { address: 0x02d8, was: "CD 4D FE", now: "CD click", note: "звук" },
            { address: 0x02e7, was: "CD 4D FE", now: "CD click", note: "звук" },
            { address: 0x0323, was: "12 13 23", now: "CD text", note: "строка" },
            { address: 0x032c, was: "12 E1 D1", now: "C3 letter", note: "символ" },
            { address: 0x0358, was: "7E C6 30 12 23", now: "CD digit 00 00", note: "цифра" },
            { address: 0x036d, was: "7E 3D E6 17 F6 10", now: "CD left C3 CE 03", note: "деревья" },
            { address: 0x03c4, was: "7E 3C E6 17 77 23", now: "CD right C3 CE 03", note: "деревья" },
            { address: 0x0442, was: "12 7E CD 64 03", now: "CD mark 00 00", note: "разметка" },
            { address: 0x0451, was: "C4 A6 04", now: "C4 lag", note: "задержка" },
            { address: 0x04dc, was: "13 12 05", now: "CD rock", note: "препятствие" },
            { address: 0x04f2, was: "13 12 05", now: "CD rock", note: "препятствие" },
            { address: 0x06d8, was: "CD AB F7", now: "00 00 00", note: "без платы" },
        ],
    },
    {
        name: "leter",
        format: "bip",
        card: {
            font: 0x015b,
            bank1: {
                "01": "04 17 00 12 17 05 06 00 11 04 17 00", // the hero walks left
                "10": "00 17 00",
                "13": "00 17 10 12 17 05 06 00 11", // and right
                "1C": "04 17 10 12 17 05 06 00 11", // stands
                "25": "00 17 10",
                "2B": "00 17 00",
                "31": "06 17 11 05 17 12 06 00 11", // climbs
                "3D": "05 17 12 00 17 00 06 17 11",
                "73": "17 10 14 17 11 1c 17 05", // shoots kneeling, to the left
                "7B": "04 17 12 17 1c",
                "46": "11 17 14",
                "0D": "1c 2a 2a", // a bullet and the monsters
                "3A": "11 1c 06", // stairs
                "49": "04 14 10", // a box with a riddle
                "4F": "06 3f 11",
                "52": "23 23 23 23 23 23 23 23 23 23 23 23", // the doors
                "28": "2b 2b", // what the boxes hold: health and a key
                "70": "2d 4f",
                "5E": "00 14 14 14 14 10", // health
            },
            draws: [
                0x1cc4, 0x1ccd, 0x1cff, 0x1d09, 0x1d21, 0x1e97, 0x1e9d, 0x1eb4, 0x1eca, 0x1ede, 0x1f0e, 0x1f11, 0x1f72,
                0x1f75, 0x1f7f, 0x1f82, 0x1fa5, 0x22f9, 0x22ff, 0x2316, 0x2756, 0x2787, 0x278a, 0x2790, 0x2793,
            ],
            sound: { slice: 24, gap: 1200, turns: 9 },
            extra: `${VECTORS}
init:   lxi sp, 76cdh
        call vectors
        mvi a, BANK1
        call setbank
        mvi c, 1fh
        call 0f809h
        call start
        jmp 1900h
clear:  call 0f809h     ; the Partner leaves the first cell alone, an attribute
        mvi a, 90h
        sta SHADOW
        jmp sync
print:  lxi d, 2830h    ; the string of health: the monitor would put it 5 cells to the right
        lxi h, 7dd5h
print1: ldax d
        cpi 0ch
        jz sync
        mov m, a
        inx d
        inx h
        jmp print1
score:  call 0f809h
        jmp sync
level2: call move
        jmp sync
`,
        },
        manual: [
            DROP_LOADER,
            ...[0x1959, 0x1978, 0x19a8, 0x1a01, 0x1a26, 0x1a5f, 0x1c5f, 0x2804, 0x2818].map((address) => ({
                address,
                was: "CD AB F7",
                now: "CD card",
                note: "звук",
            })),
            { address: 0x1c4b, was: "21 C9 F8", now: "21 00 F8", note: "выход в МОНИТОР" },
            { address: 0x1c52, was: "CD AB F7 CD AB F7", now: "00 00 00 00 00 00", note: "без платы" },
            { address: 0x1de0, was: "3E 64 3D C2 E2 1D", now: "CD slice 00 00 00", note: "пауза со звуком" },
            { address: 0x1fd9, was: "CA C9 F8", now: "CA 00 F8", note: "выход в МОНИТОР" },
            { address: 0x1fe4, was: "CD 18 F8", now: "CD print", note: "первый кадр" },
            {
                address: 0x2169,
                was: "21 00 80 11 5A 86 01 6B 77 CD 9D FA",
                now: "21 5B 11 11 B5 17 01 6B 77 CD level2",
                note: "второй уровень",
            },
            { address: 0x2204, was: "CD 09 F8", now: "CD clear", note: "очистка экрана" },
            { address: 0x27e3, was: "CD 09 F8", now: "CD score", note: "счёт" },
        ],
    },
    {
        name: "hakker",
        format: "bip",
        card: {
            font: 0x015b,
            bank0: {
                "2E": "17 17 30 31 32 33 34 35 36 37 38 39 17", // the title's letters, the digits
                "41": "72 00 65 00 6b 00 6f 00 75 00 7e 00 69 00 3a 00 6e 00 78 00 77 00", // captions, a letter is two tiles
                "6C": "2e 2a 2e", // stars
            },
            bank1: {
                "01": "04 17 10", // the ship
                "07": "17 03 17",
                "0A": "16 03 15", // enemies
                "0D": "16 17 15",
                "13": "02 17 01",
                "23": "73 00 65 6a 7e 61 73 00 70 6f 73 74 72 65 6c 71 65 6d 21 21", // СЕЙЧАС ПОСТРЕЛЯЕМ!!
                "41": "1b 2b 2b", // bullets
                "7D": "2a 00 2e",
            },
            draws: [
                0x1f7b, 0x20d5, 0x2140, 0x2165, 0x2174, 0x2181, 0x219f, 0x21a2, 0x21a7, 0x21c3, 0x21d9, 0x21f9, 0x22b9,
                0x22ef,
            ],
            sound: { slice: 200, gap: 300, turns: 1 },
            extra: `${VECTORS}
init:   lxi sp, 76cdh
        call vectors
        mvi a, BANK1
        call setbank
        mvi c, 1fh
        call 0f809h
        call start
        jmp 1d90h
begin:  call 2450h
        jmp sync

; the row above the field is cleared on both screens
top:    lxi h, 78a7h
        call top1
        lxi h, 78a7h + PICTURE - SHADOW
top1:   mvi b, 40h
        xra a
top2:   mov m, a
        inx h
        dcr b
        jnz top2
        ret

; an enemy steps to the right, HL is the cell it leaves
right:  mvi m, 0
        inx h
        call enemy
        push h
        push d
        lxi d, PICTURE - SHADOW - 4
        dad d
        mvi m, 0
        inx h
        jmp enemy1
; and to the left, HL is the cell it enters
left:   call enemy
        mvi m, 0
        push h
        push d
        lxi d, PICTURE - SHADOW
        dad d
        mvi m, 0
        dcx h
        dcx h
        dcx h
enemy1: lda BANK1 * 256 + 0ah
        mov m, a
        inx h
        lda BANK1 * 256 + 0bh
        mov m, a
        inx h
        lda BANK1 * 256 + 0ch
        mov m, a
        pop d
        pop h
        ret
enemy:  mvi m, 0ah
        inx h
        mvi m, 0bh
        inx h
        mvi m, 0ch
        inx h
        ret

; the score was printed on the game's screen
scored: lxi h, 7838h
        mov a, m
        sta 7838h + PICTURE - SHADOW
        inx h
        mov a, m
        sta 7839h + PICTURE - SHADOW
        inx h
        mov a, m
        sta 783ah + PICTURE - SHADOW
        inx h
        mov a, m
        sta 783bh + PICTURE - SHADOW
        call hide
        pop h
        pop psw
        ret

; The Partner played the tunes from the frame interrupt, a step in 40 ms
step:   call 20ebh
        push b
        mvi b, 3
step1:  call 1dfbh
        call silent
        cnz slice
        dcr b
        jnz step1
        di
        pop b
        ret
silent: push h
        push b
        lxi h, voices
        mvi b, 6
        xra a
silent1: ora m
        inx h
        dcr b
        jnz silent1
        ora a
        pop b
        pop h
        ret
beat:   push b
        call 1dfbh
        mvi b, 7
beat1:  call slice
        dcr b
        jnz beat1
        di
        pop b
        ret
intro:  call beat
        jmp beat
key:    call beat       ; wait until the key is released and another is pressed
        call 0f81bh
        cpi 0ffh
        jnz key
key1:   call beat
        call 0f81bh
        cpi 0ffh
        jz key1
        ret
; a note of the shot
chirp:  call card
        lhld voices + 4
        shld half
        lxi d, 16
        call play
        di
        ret
`,
        },
        manual: [
            DROP_LOADER,
            ...[0x1db1, 0x1e4b, 0x1e6c, 0x1ea5, 0x20ae].map((address) => ({
                address,
                was: "CD AB F7",
                now: "CD card",
                note: "звук",
            })),
            ...[0x1f03, 0x1f09, 0x1f0c, 0x1f12, 0x20dd].map((address) => ({
                address,
                was: "CD AB F7",
                now: "00 00 00",
                note: "без платы",
            })),
            ...[0x1dbd, 0x1de9, 0x1e39, 0x1f23, 0x1f64].map((address) => ({
                address,
                was: "FB",
                now: "00",
                note: "без прерываний",
            })),
            { address: 0x1f33, was: "21 00 80 11 9F 87", now: "21 5B 11 11 FA 18", note: "заставка на своём месте" },
            { address: 0x1f3c, was: "CD 0F F8", now: "CD move", note: "копирование" },
            { address: 0x2358, was: "CD 0F F8", now: "CD move", note: "копирование" },
            { address: 0x1f3f, was: "3E F3 32 F6 7F", now: "CD sync 00 00", note: "заставка" },
            { address: 0x1f44, was: "CD 03 F8", now: "CD key", note: "ожидание клавиши с музыкой" },
            { address: 0x1f5d, was: "21 C9 F8", now: "21 00 F8", note: "выход в МОНИТОР" },
            { address: 0x2008, was: "CD EB 20", now: "CD step", note: "музыка" },
            { address: 0x20c1, was: "CD AB F7", now: "CD chirp", note: "выстрел" },
            { address: 0x20e0, was: "C3 36 F8", now: "C3 00 F8", note: "выход в МОНИТОР" },
            { address: 0x2129, was: "3E 40 21 A7 78 36", now: "CD top C3 35 21", note: "верхняя строка" },
            {
                address: 0x21e7,
                was: "36 00 23 36 0A 23 36 0B 23 36 0C 23",
                now: "CD right 00 00 00 00 00 00 00 00 00",
                note: "шаг вправо",
            },
            {
                address: 0x220d,
                was: "36 0A 23 36 0B 23 36 0C 23 36 00",
                now: "CD left 00 00 00 00 00 00 00 00",
                note: "шаг влево",
            },
            { address: 0x22e9, was: "CD 03 F8", now: "CD key", note: "ожидание клавиши с музыкой" },
            { address: 0x238a, was: "CD 50 24", now: "CD begin", note: "первый кадр" },
            { address: 0x23a1, was: "3E FF 3D F5 CD 1B", now: "CD intro C3 B4 23", note: "пауза с музыкой" },
            { address: 0x23c4, was: "34", now: "2F", note: "столбец" },
            { address: 0x23c9, was: "4D", now: "48", note: "столбец" },
            { address: 0x2428, was: "E1 F1 C9", now: "C3 scored", note: "счёт" },
        ],
    },
    {
        name: "exolon",
        format: "bip",
        card: {
            font: 0x015b,
            bank0: {
                "0B": "00 04 14 10 00 04 06 15 13 00 06 17 13 15 14 15 16 03 15 06 15", // the hero
                "21": "00 06 06 13 06 15 16 03 15 04 15 00 06 10 00",
                "30": "17 17 17 17 23 23 16 17 15", // the ground, bricks, stands
                "55": "16 15 07 13 00 1c", // a cannon
                "60": "1c 1c", // bullets and missiles
                "65": "1c 2a 16 17 15 07 13 16 17 15 07 13", // an enemy's bullet, a mine, balls
            },
            bank1: {
                "01": "2e 00 00 2a 00 00 00 2a 00 00 00 00 00 00 2e 00 2e 00 00 00 00 00 2e 2a 00 2a 00", // stars
                "53": "17 17 17", // the title
            },
            draws: [
                0x117f, 0x1a99, 0x1ad1, 0x1ad9, 0x1aee, 0x1b0f, 0x1b20, 0x1b31, 0x1b41, 0x1b50, 0x1bc4, 0x1be4, 0x2272,
                0x231c, 0x2327, 0x2502, 0x267d, 0x269d, 0x26b7, 0x2752, 0x2757, 0x2790, 0x2795,
            ],
            sound: { slice: 1, gap: 1, turns: 1 },
            extra: `${VECTORS}
init:   lxi sp, 76cdh
        call vectors
        lxi h, guard
        shld 9
        mvi c, 1fh
        call 0f809h
        call start
        jmp 1160h
; The game puts some enemies off the screen, and on the RK the VG75 is there
guard:  push psw
        mov a, h
        ora a
        jm guard1
        pop psw
        jmp put
guard1: pop psw
        ret
title:  mvi a, BANK1
        call setbank
        mvi a, 90h
        sta SHADOW
        ret
begin:  mvi a, BANK0
        call setbank
        mvi a, 80h
        sta SHADOW
        ret
text:   call 1173h
        jmp sync
room:   call 2197h
        jmp sync
scroll: call move
        jmp sync

; The Partner called the game's handler from the interrupt of every frame. Here
; the loops that wait look at the frame flag of the VG75.
frame:  lda 0c001h
        ani 20h
        rz
handler: jmp 1a68h
watch:  lda 0c001h
        ani 20h
        rz
        jmp 166dh

; the game looks over its screen for everything that moves
scan:   mov a, m
        cpi 64h
        jnc scan2
scan1:  nop
        nop
        nop
        nop
        inx h
        mov a, l
        ani 1fh
        jnz scan
        call frame
        jmp scan
scan2:  cpi 82h
        rz
        cpi 90h
        jz 2246h
        jmp 2224h
; and for the stars of the title
stars:  mov a, m
        ora a
        jnz stars2
        nop
        nop
        nop
        nop
        inx h
        mov a, l
        ani 1fh
        jnz stars
        call watch
        jmp stars
stars2: cpi 8ch
        rz
        cpi 80h
        jmp 15bfh

; planets are drawn with the other bank
twinkle: inr m
        mvi a, BANK1
        call setbank
        call show
        mvi a, BANK0
        call setbank
        jmp 2246h
gun:    mvi a, BANK1
        call setbank
        call 1bd8h
        mvi a, BANK0
        jmp setbank

; the numbers in the bottom line are text
bullet: call 25e7h
        jmp status
missile: dcr m
        call status
        jmp 2411h
reload: sta 7fd2h
        jmp status
life:   sta 7fb5h
        jmp status
points: dcr b
        jnz 1ba1h
        pop h
status: push psw
        push d
        push h
        lxi h, 7fadh
        lxi d, 7fadh + PICTURE - SHADOW
status1: mov a, m
        stax d
        inx h
        inx d
        mov a, l
        cpi 0e5h
        jnz status1
        pop h
        pop d
        pop psw
        ret
`,
        },
        manual: [
            DROP_LOADER,
            ...[
                0x11ff, 0x1ae2, 0x1af7, 0x1b18, 0x1b29, 0x1b3a, 0x1b4a, 0x24ea, 0x2521, 0x255d, 0x2599, 0x25c2, 0x2616,
                0x262b, 0x2640, 0x268b, 0x26cd, 0x26e1, 0x2708, 0x271c, 0x27bc, 0x2871, 0x28c6, 0x28f2,
            ].map((address) => ({ address, was: "CD AB F7", now: "CD card", note: "звук" })),
            ...[0x1227, 0x168a, 0x1a8f, 0x1c4d, 0x292a, 0x2971].map((address) => ({
                address,
                was: "FB",
                now: "00",
                note: "без прерываний",
            })),
            ...[0x1b88, 0x1b91, 0x1b9a].map((address) => ({
                address,
                was: "CD D8 1B",
                now: "CD gun",
                note: "пушка на планете",
            })),
            ...[0x1c4a, 0x291c, 0x296e].map((address) => ({
                address,
                was: "CD 97 21",
                now: "CD room",
                note: "новая комната",
            })),
            { address: 0x1202, was: "3E 90 32 D0 76", now: "CD title 00 00", note: "заставка" },
            { address: 0x1224, was: "CD 73 11", now: "CD text", note: "заставка" },
            { address: 0x15b9, was: "7E FE 8C", now: "C3 stars", note: "звёзды и опрос кадра" },
            { address: 0x1693, was: "21", now: "C9", note: "без вектора прерывания" },
            { address: 0x16c8, was: "CD 73 11", now: "CD text", note: "таблица рекордов" },
            { address: 0x1738, was: "CD 0F F8", now: "CD scroll", note: "сдвиг таблицы" },
            { address: 0x173f, was: "11 00 07", now: "11 00 02", note: "задержка таблицы" },
            { address: 0x1742, was: "CD 2A F8", now: "CD pause", note: "задержка" },
            { address: 0x1a51, was: "21", now: "C9", note: "без вектора прерывания" },
            { address: 0x1ba4, was: "05 C2 A1", now: "C3 points", note: "счёт" },
            { address: 0x1c34, was: "3E 80 32 D0 76", now: "CD begin 00 00", note: "начало игры" },
            { address: 0x2216, was: "7E FE 82", now: "C3 scan", note: "обход экрана и опрос кадра" },
            { address: 0x226e, was: "34 C3 46", now: "C3 twinkle", note: "звёзды на планете" },
            { address: 0x2509, was: "CD E7 25", now: "CD bullet", note: "число пуль" },
            { address: 0x25fe, was: "CD 2A F8", now: "CD pause", note: "задержка" },
            { address: 0x2691, was: "35 C3 11 24", now: "C3 missile 00", note: "число ракет" },
            { address: 0x27cc, was: "32 D2 7F", now: "CD reload", note: "запас пуль и ракет" },
            { address: 0x28e6, was: "32 B5 7F", now: "CD life", note: "число жизней" },
            { address: 0x2927, was: "32 D2 7F", now: "CD reload", note: "запас пуль и ракет" },
        ],
    },
    {
        name: "lifepro",
        format: "rkp",
        code: {
            from: 0x0cef,
            to: 0x0d54,
            note: "точка из четвертей символа, опрос кадра",
            source: `
; A dot of modes 3-6: D = 0-127 down, E = 0-127 across. The Partner has symbols
; of 2x3 dots, the RK 2x2, so a dot is two cells high here
plot:   mov a, d
        rrc
        rrc
        push psw        ; carry: the lower half
        ani 1fh
        lxi b, 613bh
        push d
        call 0e90h
        pop d
        mov a, e
        ora a
        rar
        mov c, a
        mvi b, 0
        dad b
        mvi b, 1        ; upper left, upper right
        mvi c, 2
        mov a, e
        rrc
        jc plot1
        mov c, b
plot1:  pop psw
        mov a, c
        jnc plot2
        mvi c, 10h      ; lower left, lower right
        cpi 1
        jz plot2
        mvi c, 4
plot2:  mov a, c
        ora m
        mov m, a
        ret
; the handler of the frame interrupt is called when the VG75 has shown a frame
busy:   call frame
        lda 0599h
        cma
        ret
idle:   call frame
        jmp 04f4h
frame:  lda 0c001h
        ani 20h
        rz
        push b
        push d
        call 0508h
        pop d
        pop b
        ret
beep:   mvi c, 96
beep1:  ei
        call wave
        di
        call wave
        dcr c
        jnz beep1
        ret
wave:   mvi a, 64
wave1:  dcr a
        jnz wave1
        ret
`,
        },
        manual: [
            { address: 0x0029, was: "FB 3E 20 D3 DA", now: "00 00 00 00 00", note: "без прерываний" },
            { address: 0x046d, was: "11 00 80", now: "11 00 6C", note: "вторая часть памяти для точек" },
            { address: 0x0474, was: "01 AA 0E", now: "01 AA 01", note: "её размер" },
            { address: 0x04ef, was: "3A 99 05 2F C9", now: "C3 busy 00 00", note: "опрос кадра при расчёте" },
            { address: 0x04fb, was: "76 C3 F4 04", now: "C3 idle 00", note: "ожидание клавиши" },
            ...[0x0544, 0x054c, 0x055f].map((address) => ({
                address,
                was: "32 03 D9",
                now: "32 03 80",
                note: "порт клавиатуры",
            })),
            { address: 0x0551, was: "FB", now: "00", note: "без прерываний" },
            { address: 0x0553, was: "3A 04 76", now: "3A 06 76", note: "признак РУС" },
            { address: 0x0557, was: "32 04 76", now: "32 06 76", note: "признак РУС" },
            ...[0x0582, 0x058e].map((address) => ({
                address,
                was: "3A 02 D9",
                now: "3A 02 80",
                note: "порт клавиатуры",
            })),
            { address: 0x0716, was: "0E C0 21", now: "C3 beep", note: "сигнал ошибки" },
            ...[0x0b5e, 0x0fa8].map((address) => ({ address, was: "21 01 D8", now: "21 01 C0", note: "адрес ВГ75" })),
            { address: 0x0b53, was: "8C", now: "00", note: "без атрибута знакогенератора" },
            { address: 0x0b6b, was: "59", now: "53", note: "длина строки" },
            { address: 0x0b77, was: "21 08 DB", now: "21 08 E0", note: "адрес ВТ57" },
            { address: 0x0be0, was: "21 BD 77", now: "21 C2 77", note: "поле в столбце МОНИТОРА" },
            { address: 0x0caa, was: "01 BD 77", now: "01 C2 77", note: "поле в столбце МОНИТОРА" },
            { address: 0x0d7e, was: "21 C7 79", now: "21 CC 79", note: "счётчик поколений" },
            ...[0x09d5, 0x0a12, 0x0a4f, 0x0a8c].map((address) => ({
                address,
                was: "21 98 0D",
                now: "21 90 0D",
                note: "счётчик поколений обычными цифрами",
            })),
            ...[0x09e1, 0x0a1e, 0x0a5b, 0x0a98].map((address) => ({
                address,
                was: "21 89 0C",
                now: "21 6A 0C",
                note: "очистка поля",
            })),
            ...[0x0c17, 0x0c21, 0x0c2b, 0x0c35].map((address) => ({
                address,
                was: "CD 95 0B",
                now: "CD 4E 0B",
                note: "экран из строк по 8 линий",
            })),
            ...[0x0c1e, 0x0c28, 0x0c32].map((address) => ({
                address,
                was: "C3 3C 0C",
                now: "C3 0D 0C",
                note: "размер поля обычными цифрами",
            })),
            { address: 0x0c3c, was: "E5 21 A3", now: "C3 0D 0C", note: "размер поля обычными цифрами" },
            { address: 0x09c6, was: "CD 58 0D", now: "CD 60 0D", note: "режим 3: поле рисуется заново" },
            { address: 0x09c9, was: "21 CA 06", now: "21 D4 06", note: "режим 3: поле рисуется заново" },
            { address: 0x0fa2, was: "C3 36 F8", now: "C3 00 F8", note: "выход в МОНИТОР" },
            { address: 0x1788, was: "35", now: "32", note: "число точек в тексте" },
            {
                address: 0x1905,
                was: "30 38 30 30 30 2C 44 37 46 46",
                now: "4F 36 43 30 30 2C 37 35 46 46",
                note: "адреса в тексте",
            },
            { address: 0x1007, was: "80", now: "20", note: "атрибут в тексте" },
            { address: 0x113b, was: "8C", now: "20", note: "атрибут в тексте" },
            { address: 0x154d, was: "AC", now: "20", note: "атрибут в тексте" },
            { address: 0x1575, was: "8C", now: "20", note: "атрибут в тексте" },
            { address: 0x1da3, was: "8E", now: "20", note: "атрибут в тексте" },
            { address: 0x1da5, was: "8C", now: "20", note: "атрибут в тексте" },
        ],
    },
];
