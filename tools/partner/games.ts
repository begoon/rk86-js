// The Partner 01.01 games that tools/build_partner.ts ports to the Radio-86RK.

import { CAVE } from "./cave.ts";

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
        // Where the tables go, when the program needs the start of that place.
        tables?: number;
        // Tiles that look better than their lit quarters.
        bank0?: Tiles;
        bank1?: Tiles;
        // MOV M, A and MVI M instructions that draw.
        draws?: number[];
        // The game's variables lie where the picture is: LDA, STA, LHLD and SHLD in
        // these runs of code that use addresses from..to get them moved by `by`.
        cells?: { code: [number, number][]; from: number; to: number; by: number };
        // The game plays notes through the card's ROM.
        sound?: Sound;
        // Columns to move the picture right: a TV doesn't show the first six.
        shift?: number;
        // i8080 code for this game only, assembled after shim.asm.
        extra: string;
    };
    // i8080 code in the place of a routine the RK doesn't need.
    code?: { from: number; to: number; source: string; note: string };
    // i8080 code for this game only, placed after the program.
    extra?: string;
    // Text in the second character set of the Partner.
    text?: [number, number][];
    // Attributes that only choose a character set.
    attributes?: number[];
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

// What RST 1 calls in such games.
const GUARD = `
; The game puts some enemies off the screen, and on the RK the VG75 is there
guard:  push psw
        mov a, h
        ora a
        jm guard1
        pop psw
        jmp put
guard1: pop psw
        ret
`;

// Prints a string on the game's own screen, where the Partner's monitor would have
// put it: its text starts 5 columns further left than on the RK, and a string may
// have attributes in it.
const PRINT = `
HOME    equ 77bdh
print:  mov a, m
        inx h
        ora a
        rz
        push b
        push d
        push h
        lhld cursor
        call print1
        shld cursor
        pop h
        pop d
        pop b
        jmp print
print1: cpi 1fh
        jz cls
        cpi 7
        jz bell
        cpi 1bh
        jz print6
        cpi 0dh
        jz print4
        cpi 0ah
        jz print3
        cpi 1ah
        jz print3
        cpi 19h
        jz print7
        cpi 0ch
        jz print2
        cpi 8
        jz print8
        cpi 18h
        jz print9
        cpi 20h         ; a space is stored as 0
        jnz print12
        xra a
print12: mov m, a
print9: inx h
        ret
bell:   mvi c, 7
        jmp 0f809h
print8: dcx h
        ret
print2: lxi h, HOME
        ret
print3: push b
        lxi b, 78
        dad b
        pop b
        ret
print7: push b
        lxi b, -78
        dad b
        pop b
        ret
; the start of the line: the last one that is not after the cursor
print4: xchg
        lxi h, HOME - 3
        lxi b, 78
print5: dad b
        mov a, e
        sub l
        mov a, d
        sbb h
        jnc print5
        lxi b, -75
        dad b
        ret
; 1B 59, line + 20, column + 20; after 1B the monitor skips any other character
print6: pop d           ; DE = the return address, the string is under it
        xthl
        mov a, m
        inx h
        cpi 59h
        jz print13
        xthl
        push d
        ret
print13:
        mov b, m
        inx h
        mov c, m
        inx h
        xthl
        push d
        push b
        mov a, b
        sui 20h
        cpi 25          ; there are 25 lines
        jc print14
        mvi a, 24
print14: lxi h, HOME
        lxi d, 78
        ora a
        jz print11
print10: dad d
        dcr a
        jnz print10
print11: pop b
        mov a, c
        sui 20h
        mov e, a
        dad d
        ret
; clears all but the first cell, which has the attribute of the screen
cls:    push b
        lxi h, SHADOW + 1
        lxi b, 78 * 30 - 1
cls1:   mvi m, 0
        inx h
        dcx b
        mov a, b
        ora c
        jnz cls1
        pop b
        lxi h, SHADOW
        mov a, m
        ora a
        jnz cls2
        mvi m, 8ch
cls2:   lxi h, HOME
        shld cursor
        ret
cursor: dw HOME
`;

// The same on the monitor's screen, for a game without the card, and C = 1F or 07.
const PRINT_TEXT = `${PRINT.replace("mvi m, 8ch", "mvi m, 80h")}
SHADOW  equ 76d0h
putc:   mov a, c
        cpi 1fh
        jnz 0f809h
        push h
        lxi h, HOME
        shld cursor
        pop h
        call 0f809h
; takes the cursor of the monitor off the screen: nothing moves it there
hide:   push psw
        mvi a, 80h
        sta 0c001h
        mvi a, 7fh
        sta 0c000h
        mvi a, 3fh
        sta 0c000h
        pop psw
        ret
`;

// Was CALL F809: prints C there. A line has 64 columns.
const PRINT_C = `
printc: push h
        push d
        push b
        push psw
        lhld cursor
        mov a, c
        cpi 7
        jz printc5
        push h
        call print1
        pop d
        inx d
        mov a, l
        cmp e
        jnz printc4
        lda column
        inr a
        cpi 64
        jnz printc1
        lxi d, 78 - 64
        dad d
        xra a
printc1: sta column
printc2: shld cursor
printc3: pop psw
        pop b
        pop d
        pop h
        ret
printc4: mov a, c
        cpi 0ah
        jz printc2
        xra a
        jmp printc1
printc5: call 0f809h
        jmp printc3
column: db 0
`;

const KOI7 = "ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧ";
export const PORTED = [..."ПЕРЕНОС НА РК: ДЕМИН А., 2027"].map((letter) => {
    const index = KOI7.indexOf(letter);
    return index < 0 ? letter.charCodeAt(0) : 0x60 + index;
});

// Who made the port, under the author's name on the title screen: only in the
// picture, so the game never sees it and the next screen wipes it off.
const credit = (row: number, column: number): string => `
credit: push h
        push d
        push psw
        lxi h, PICTURE + ${row * 78 + column}
        lxi d, ported
credit1: ldax d
        ora a
        jz credit2
        mov m, a
        inx h
        inx d
        jmp credit1
credit2: pop psw
        pop d
        pop h
        ret
ported: db ${PORTED.join(", ")}, 0
`;

export const GAMES: PartnerGame[] = [
    {
        name: "aeroplan",
        format: "bip",
        card: {
            font: 0x015b,
            bank0: {
                "11": "06 11", // a bomb
                "21": "14 10 00 07 17 17 17 17 17 17 0e", // the plane
                "40": "12 16 05 10 12 16 04 16 05 13 06 07 03 13 01 11", // fire
            },
            bank1: { "20": range(0x20, 0x7e) },
            draws: [0x1185, 0x15a3, 0x15d7, 0x16c8, 0x16cb, 0x16df, 0x16e2, 0x16f2, 0x16f5],
            extra: `${VECTORS}${credit(29, 9)}
init:   lxi sp, 76cdh
        call vectors
        mvi c, 1fh
        call 0f809h
        call start
        jmp 11aah
title:  call 11deh
        call sync
        jmp credit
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
            extra: `${credit(3, 34)}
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
        call sync
        jmp credit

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
                "2E": "23", // bricks
                "49": "04 14 10", // a box with a riddle
                "4F": "06 3f 11",
                "52": "28 28 28 28 28 28 29 29 29 29 29 29", // the doors
                "28": "2b 2b", // what the boxes hold: health and a key
                "70": "2d 4f",
                "5E": "00 14 14 14 14 10", // health
            },
            draws: [
                0x1cc4, 0x1ccd, 0x1cff, 0x1d09, 0x1d21, 0x1e97, 0x1e9d, 0x1eb4, 0x1eca, 0x1ede, 0x1f0e, 0x1f11, 0x1f72,
                0x1f75, 0x1f7f, 0x1f82, 0x1fa5, 0x22f9, 0x22ff, 0x2316, 0x2756, 0x2787, 0x278a, 0x2790, 0x2793,
            ],
            sound: { slice: 24, gap: 1200, turns: 9 },
            shift: 6,
            extra: `${VECTORS}${credit(26, 4)}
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
        jz shown
        mov m, a
        inx d
        inx h
        jmp print1
shown:  call sync
        jmp credit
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
                "1C": "13 03 03 03 03 07 11 00 2a 2a 00 06 15 14 14 14 14 16", // a monitor with a star
                "60": "00 5c 5c 2f 00 00 00 03 17 17 5c 00", // a hand
                "08": "04 14 14 14 14 10 06 23 23 23 23 11 02 03 03 03 03 01", // a keyboard
            },
            bank1: {
                "01": "04 17 10", // the ship
                "07": "17 03 17",
                "0A": "15 4d 16", // enemies: feelers and teeth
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
            shift: 4,
            extra: `${VECTORS}${credit(29, 10)}
init:   lxi sp, 76cdh
        call vectors
        mvi a, BANK1
        call setbank
        mvi c, 1fh
        call 0f809h
        call start
        jmp 1d90h
front:  call sync
        jmp credit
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
            { address: 0x1f3f, was: "3E F3 32 F6 7F", now: "CD front 00 00", note: "заставка" },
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
            shift: 4,
            extra: `${VECTORS}${credit(28, 7)}
init:   lxi sp, 76cdh
        call vectors
        lxi h, guard
        shld 9
        mvi c, 1fh
        call 0f809h
        call start
        jmp 1160h
${GUARD}title:  mvi a, BANK1
        call setbank
        mvi a, 90h
        sta SHADOW
        ret
begin:  mvi a, BANK0
        call setbank
        mvi a, 80h
        sta SHADOW
        ret
front:  call text
        jmp credit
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
            { address: 0x1224, was: "CD 73 11", now: "CD front", note: "заставка" },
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
        name: "batty",
        format: "bip",
        card: {
            font: 0x015b,
            // the card tells the bricks apart by colour
            bank0: {
                "28": "28 29", // the ball
                "31": "28 17 29", // the bat
                "34": "03 01 3c 3e 5b 5d 23 23 3d 3d 26 26",
                "40": "2b 2b 2b 2b 2b 2b 2b 2b 2b 2b 2b 2b 2b 2b 2b 2b",
                "60": "5c 15 16 2f 00 00 00 58 58 00", // the alien: claws and legs
                "70": "11 06", // its bomb
            },
            draws: [
                0x1273, 0x1278, 0x127f, 0x1289, 0x128c, 0x128f, 0x1292, 0x1295, 0x1298, 0x129b, 0x129e, 0x12a1, 0x12a4,
                0x12b0, 0x12f2, 0x12f5, 0x12fc, 0x12ff, 0x1334, 0x1337, 0x1344, 0x1347, 0x1357, 0x135a, 0x14c2, 0x14c5,
                0x14cb, 0x14ce, 0x14d4, 0x14d7, 0x1538, 0x153b, 0x16f0, 0x16f3, 0x16f6, 0x16f9, 0x16ff, 0x1702, 0x1705,
                0x1708, 0x1749, 0x174c, 0x174f, 0x1752, 0x1758, 0x175b, 0x175e, 0x1761, 0x17d7, 0x17da, 0x1809, 0x180e,
            ],
            cells: {
                code: [
                    [0x1160, 0x13ac],
                    [0x13e3, 0x189b],
                ],
                from: 0x7400,
                to: 0x7551,
                by: -0x0a00,
            },
            shift: 4,
            extra: `${VECTORS}${credit(24, 20)}
init:   call vectors
        call start
        jmp 1160h
; attributes of a string go to the screen, the monitor would take them for commands
text:   mov a, m
        ora a
        rz
        mov c, a
        jm text1
        cpi 1fh
        jz text2
        call 0f809h
        inx h
        jmp text
text1:  push h
        lhld 7600h      ; the cursor
        push h
        push b
        mvi c, 20h
        call 0f809h
        pop b
        pop h
        mov m, c
        pop h
        inx h
        jmp text
text2:  call clear
        inx h
        jmp text
clear:  call 0f809h
        mvi a, 8ch
        sta SHADOW
        ret
shown:  call text
        jmp sync
typed:  call 0f809h
        jmp sync
front:  call sync
        call credit
        jmp 0f803h
wait:   call sync
        jmp 0f803h

; the floor: cells of it that have changed
floor:  lxi h, 7f0dh
        lda 125ch
floor1: cmp m
        cnz put
        inx h
        mov a, l
        cpi 4dh
        lda 125ch
        jnz floor1
        ret

; lives and score
status: call 1552h
        push h
        push d          ; the ball
        push b
        lxi h, 77c4h
        lxi d, 77c4h + PICTURE - SHADOW
        mvi b, 56
status1: mov a, m
        stax d
        inx h
        inx d
        dcr b
        jnz status1
        pop b
        pop d
        pop h
        ret

; was CALL F7AB, note 0 for 9 ms: a third of a turn at 39 Hz
click:  ei
        lxi d, 136
        call pause
        di
        ret
`,
        },
        manual: [
            DROP_LOADER,
            { address: 0x1169, was: "11 A0 01", now: "11 60 01", note: "длина шага" },
            { address: 0x116c, was: "CD 2A F8", now: "CD pause", note: "задержка" },
            { address: 0x1179, was: "CD AB F7", now: "00 00 00", note: "без платы" },
            { address: 0x118d, was: "CD AB F7", now: "00 00 00", note: "без платы" },
            { address: 0x1192, was: "CD 09 F8", now: "CD clear", note: "очистка экрана" },
            { address: 0x117f, was: "CD 03 F8", now: "CD front", note: "заставка" },
            { address: 0x11d3, was: "21 AD 13", now: "21 B2 13", note: "экран РК на 5 знаков правее" },
            { address: 0x11d6, was: "CD 18 F8", now: "CD shown", note: "первый кадр" },
            { address: 0x1207, was: "CD 52 15", now: "CD status", note: "строка счёта" },
            { address: 0x1219, was: "CD 18 F8", now: "CD text", note: "заставка" },
            { address: 0x1258, was: "21 0D 7F", now: "C3 floor", note: "пол" },
            { address: 0x1457, was: "CD AB F7", now: "CD click", note: "звук" },
            ...[0x1844, 0x186c, 0x187d, 0x1883, 0x1889].map((address) => ({
                address,
                was: "CD 18 F8",
                now: "CD text",
                note: "надписи",
            })),
            ...[0x184d, 0x186f, 0x188c].map((address) => ({
                address,
                was: "CD 03 F8",
                now: "CD wait",
                note: "надписи",
            })),
        ],
    },
    {
        name: "sherif",
        format: "bip",
        card: {
            font: 0x015b,
            bank0: {
                "08": "04 17 13 03 28 17 17 29 02 13 07 01 04 11 06 10", // the sheriff looks right: a cap, round arms
                "18": "03 02 01 02 01 03 01 03", // jumps, takes a step
                "21": "23 23", // bricks
                "23": "28 29", // balls
                "25": "5b 5d", // windows
                "28": "1b 3d 1b 02", // ladders; a step
                "2C": "03 07 17 10 28 17 17 29 02 13 07 01 04 11 06 10", // the sheriff looks left
                "3C": "02 03 03 01 02 01 01 02",
                "44": "28 29 28 29",
                "48": "00 00 53 43 4f 52 45 3a 00", // small letters
                "51": "1c",
                "69": "2d 2e 2d 2a 2d 2e 2d 2a 2d", // sparks over the rocket
                "52": "00 00 41 54 54 45 4d 50 54 53 3a 00",
            },
            bank1: {
                // the face of the title: a hat, glasses, a beard, a cigar
                "21": "00 04 14 17 17 14 10 00 03 03 13 4f 4f 07 03 03 00 00 17 1c 1c 17 00 00 02 17 17 5c 00 00 00 2a",
            },
            draws: [
                0x14c8, 0x14cb, 0x14d5, 0x14e6, 0x14e9, 0x1523, 0x1526, 0x155f, 0x1562, 0x1569, 0x156c, 0x157e, 0x1583,
                0x1586, 0x159e, 0x15a1, 0x1c6f, 0x1c72, 0x1c75, 0x1c78, 0x1c80, 0x1c83, 0x1c86, 0x1c89, 0x1c92, 0x1c95,
                0x1c98, 0x1c9b, 0x1ca5, 0x1ca8, 0x1cab, 0x1cae, 0x1cb8, 0x1cbb, 0x1cbe, 0x1cc1, 0x1cc9, 0x1ccc, 0x1ccf,
                0x1cd2, 0x1cdd, 0x1ce0, 0x1ce8, 0x1ceb, 0x1cf1, 0x1cf4, 0x1cf7, 0x1cfa, 0x1d02, 0x1d05, 0x1d08, 0x1d0b,
                0x1d14, 0x1d17, 0x1d1a, 0x1d1d, 0x1d27, 0x1d2a, 0x1d2d, 0x1d30, 0x1d39, 0x1d3c, 0x1d46, 0x1d49, 0x1d52,
                0x1d55, 0x1d58, 0x1d5b, 0x1d63, 0x1d68, 0x1d73, 0x1d75, 0x1e4e, 0x1e51, 0x1e54, 0x1fa6, 0x1fb6, 0x1fc7,
                0x1fd9, 0x2523,
            ],
            sound: { slice: 1, gap: 1, turns: 1 },
            shift: 6,
            extra: `${VECTORS}${credit(28, 4)}
init:   lxi sp, 76cdh
        call vectors
        call cls
        call start
        jmp 1160h
front:  call text
        jmp credit
text:   call print
        jmp sync
begin:  call 1d78h
        jmp sync
again:  call 2556h
        jmp sync
room2:  call 2619h
        jmp sync
room3:  call 2688h
        jmp sync
room4:  call 2623h
        jmp sync
; a new ball comes out
ball:   push h
        lxi h, 785dh
        mvi m, 23h
        call show
        inx h
        mvi m, 24h
        call show
        pop h
        ret
; numbers are text
score:  call 1f60h
        push h
        push d
        push b
        lxi h, 77cah
        lxi d, 77cah + PICTURE - SHADOW
        mvi b, 6
score1: mov a, m
        stax d
        inx h
        inx d
        dcr b
        jnz score1
        pop b
        pop d
        pop h
        ret
lives:  sta 77f5h
        sta 77f5h + PICTURE - SHADOW
        ret
; a frame of the last scene
scene:  call sync
        jmp pause
${PRINT}`,
        },
        manual: [
            DROP_LOADER,
            { address: 0x11a5, was: "CD AB F7", now: "00 00 00", note: "без платы" },
            { address: 0x11aa, was: "32 54 76", now: "00 00 00", note: "ячейка МОНИТОРа" },
            { address: 0x11b0, was: "CD 18 F8", now: "CD front", note: "заставка" },
            { address: 0x11be, was: "CD 78 1D", now: "CD begin", note: "первый экран" },
            ...[0x1e56, 0x1e82].map((address) => ({
                address,
                was: "3E 23 32 5D 78 3E 24 32 5E 78",
                now: "CD ball 00 00 00 00 00 00 00",
                note: "новый шар",
            })),
            ...[0x1e69, 0x1e96, 0x20be, 0x20d2, 0x2317, 0x2335, 0x2390, 0x23ae, 0x2575, 0x266e].map((address) => ({
                address,
                was: "CD AB F7",
                now: "CD card",
                note: "звук",
            })),
            ...[0x20c1, 0x20d5, 0x2665, 0x2668].map((address) => ({
                address,
                was: "CD 60 1F",
                now: "CD score",
                note: "счёт",
            })),
            { address: 0x1929, was: "0E 1F CD 09 F8", now: "CD cls 00 00", note: "очистка экрана" },
            ...[0x1948, 0x1d8d, 0x261f, 0x2629, 0x268e].map((address) => ({
                address,
                was: "CD 18 F8",
                now: "CD print",
                note: "вывод строки",
            })),
            { address: 0x2535, was: "CD 56 25", now: "CD again", note: "экран после потери" },
            { address: 0x2541, was: "32 F5 77", now: "CD lives", note: "попытки" },
            { address: 0x257f, was: "CD 18 F8", now: "CD text", note: "конец игры" },
            { address: 0x25e9, was: "CD 19 26", now: "CD room2", note: "второй экран" },
            { address: 0x25fe, was: "CD 88 26", now: "CD room3", note: "третий экран" },
            { address: 0x2613, was: "CD 23 26", now: "CD room4", note: "четвёртый экран" },
            { address: 0x273e, was: "CD AB F7", now: "00 00 00", note: "без платы" },
            { address: 0x2a58, was: "11 00 06 CD 2A F8", now: "11 EE 02 CD scene", note: "кадр последней сцены" },
        ],
    },
    {
        name: "gardener",
        format: "bip",
        card: {
            font: 0x015b,
            tables: 0x0a00,
            // the codes of the living are those of the RK font
            bank1: {
                "08": "00 09 00 0b 00 00 0e 0f",
                "1D": "1d 2a",
                "20": range(0x20, 0x7e),
                "58": "26",
                "76": "17",
            },
            draws: [
                0x19a9, 0x19ae, 0x19b4, 0x19d7, 0x19dc, 0x19e2, 0x19f6, 0x19f9, 0x1a01, 0x1a13, 0x1a16, 0x1a1c, 0x1a4e,
                0x1a51,
            ],
            shift: 4,
            extra: `${VECTORS}${credit(25, 14)}
; the game moves to 0100
init:   lxi sp, 76cdh
        call vectors
        mvi a, BANK1
        call setbank
        call cls
        call start
        lxi h, 1924h
        lxi d, 2160h
        lxi b, 100h
        call move
        jmp 100h
text:   call print
        jmp sync
wait:   call sync
        call credit
        jmp 0f803h
garden: call 27fh
        jmp sync
; the gardener is caught
caught: ei
        push h
        push d
        lxi d, PICTURE - SHADOW
        dad d
        mvi m, 2ah
        pop d
        pop h
        di
        ret
${PRINT}${PRINT_C}`,
        },
        manual: [
            DROP_LOADER,
            { address: 0x192d, was: "CD AB F7", now: "00 00 00", note: "без платы" },
            {
                address: 0x1930,
                was: "21 00 80 11 9F 87",
                now: "21 5B 11 11 FA 18",
                note: "картинка из файла, а не из памяти с 8000",
            },
            { address: 0x1939, was: "CD 0F F8", now: "CD move", note: "копирование картинки" },
            ...[0x193c, 0x194a, 0x1b12, 0x1b15].map((address) => ({
                address,
                was: "CD 03 F8",
                now: "CD wait",
                note: "экран готов, ждать клавишу",
            })),
            { address: 0x1942, was: "CD 18 F8", now: "CD text", note: "заставка" },
            { address: 0x195a, was: "CD 7F 02", now: "CD garden", note: "новый сад" },
            {
                address: 0x1a82,
                was: "3E 70 32 02 D9 3E 7F 32 02 D9",
                now: "CD caught 00 00 00 00 00 00 00",
                note: "звук",
            },
            { address: 0x1aed, was: "CD 09 F8", now: "CD printc", note: "вывод сада" },
            { address: 0x1b0f, was: "CD 18 F8", now: "CD print", note: "поздравление" },
        ],
    },
    {
        name: "pilot",
        format: "bip",
        card: {
            font: 0x1c00,
            bank0: {
                "0B": "0b", // arrows and lines of the title; a rocket is one too
                "0E": "0e 0f",
                "1B": "2b 1c 1d",
                "27": "27 28 29 2a 2b 2c 2d 2e 2f", // enemies, bullets
                "30": range(0x30, 0x3d),
                "46": "46",
                "3E": "16 17 15 30 5e 30", // a skull
                "47": "2a 1c 1c 16 4f 4f 15 10", // the helicopter: windows
                "5A": "1b 13 07 4f", // a fuel dump on wheels
                "50": "5c 58 2f", // crossbones
                "55": "23", // the ground
                "5F": "4c",
                "53": "53",
                "60": range(0x60, 0x7e),
                C1: "2a", // the wreck
            },
            draws: [
                0x0187, 0x0189, 0x018b, 0x018d, 0x018f, 0x0191, 0x0193, 0x0195, 0x019b, 0x019d, 0x019f, 0x01a1, 0x01a3,
                0x01ac, 0x01af, 0x01b2, 0x01b5, 0x01b8, 0x01bb, 0x01be, 0x01c1, 0x01c5, 0x01c8, 0x01cb, 0x01ce, 0x01d1,
                0x01f1, 0x0214, 0x022f, 0x0260, 0x0293, 0x0296, 0x0299, 0x029f, 0x02a2, 0x02a5, 0x02aa, 0x02d1, 0x02dc,
                0x031e, 0x0321, 0x0324, 0x0327, 0x032a, 0x032d, 0x0330, 0x0336, 0x0339, 0x033c, 0x033f, 0x0342, 0x0347,
                0x0367, 0x039c, 0x039f, 0x03a2, 0x03a5, 0x03c5, 0x03c7, 0x03c9, 0x03cb, 0x03d3, 0x03d5, 0x03d7, 0x03d9,
                0x03db, 0x03dd, 0x03df, 0x03e4, 0x03e6, 0x03e8, 0x03ea, 0x03ec, 0x03f9, 0x0424, 0x044d, 0x0450, 0x0452,
                0x0458, 0x045a, 0x045c, 0x053c, 0x0573, 0x0578, 0x057d,
            ],
            shift: 3,
            extra: `${VECTORS}${credit(28, 9)}
CELLS   equ 6a00h
init:   lxi sp, 76cdh
        call vectors
        mvi a, 80h
        sta SHADOW
        call cls
        call start
; what was at 0003-0013, where the vectors are
        lxi h, 6efh
        call print
        call sync
        call credit
        call 0f803h
        mvi a, 5
        sta 0a64h
        sta 5cch
        jmp 14h
text:   call print
        jmp sync
; landing is allowed: the game prints it again at every step
landing: lda 7870h
        cpi 1ch
        rz
        jmp text
clear:  call cls
        jmp sync
wait:   call sync
        jmp 0f803h
lives:  call printc
        jmp sync
; was the loop at 003A-006E: moves 68 cells of the ground to the left. The tile
; is in 0053; 006F takes a new cell from the level, or leaves at its end
ground: call symbol
        lxi b, PICTURE - SHADOW
        lxi d, CELLS
ground1: ldax d
        mov l, a
        inx d
        ldax d
        mov h, a
        mvi m, 0
        push h
        dad b
        mvi m, 0
        pop h
        dcx h
        mov a, m
        cpi 8
        jz ground3
ground2: lda 53h
        mov m, a
        xchg
        mov m, d
        dcx h
        mov m, e
        inx h
        inx h
        xchg
        dad b
        lda tile
        mov m, a
        mov a, e
        cpi 68 * 2
        jnz ground1
        jmp 149h
ground3: call 6fh
        call symbol
        jmp ground2
symbol: push h
        lda 53h
        mov l, a
        mvi h, BANK0
        mov a, m
        sta tile
        pop h
        ret
tile:   db 0
; the last two digits of the score
zeros:  call hexa
        jmp sync
; was CALL F815: prints A
hexa:   push psw
        rrc
        rrc
        rrc
        rrc
        call hexa1
        pop psw
hexa1:  push b
        ani 0fh
        adi 30h
        mov c, a
        call printc
        pop b
        ret
${PRINT}${PRINT_C}`,
        },
        manual: [
            { address: 0x0000, was: "C3 00 1B", now: "C3 init", note: "без загрузки шрифта в плату" },
            { address: 0x0016, was: "CD 09 F8", now: "CD clear", note: "очистка экрана" },
            ...[0x001c, 0x06d3].map((address) => ({
                address,
                was: "CD 18 F8",
                now: "CD print",
                note: "вывод строки",
            })),
            ...[0x0022, 0x05d0, 0x0650, 0x06a1, 0x0a29].map((address) => ({
                address,
                was: "CD 18 F8",
                now: "CD text",
                note: "вывод строки",
            })),
            { address: 0x008b, was: "CD 18 F8", now: "CD landing", note: "посадка разрешена" },
            { address: 0x06aa, was: "CD 09 F8", now: "CD lives", note: "запасные вертолёты" },
            { address: 0x06da, was: "CD 15 F8", now: "CD hexa", note: "очки" },
            { address: 0x06de, was: "CD 15 F8", now: "CD zeros", note: "очки" },
            { address: 0x003a, was: "AF 32 47", now: "C3 ground", note: "сдвиг рельефа" },
            { address: 0x009f, was: "75", now: "6A", note: "таблица рельефа" },
            { address: 0x00af, was: "75", now: "6A", note: "таблица рельефа" },
            { address: 0x0108, was: "15", now: "0C", note: "звук короче: шаг той же длины" },
            { address: 0x012b, was: "00", now: "FB", note: "звук" },
        ],
    },
    {
        name: "billiard",
        format: "bip",
        card: {
            font: 0x0970,
            bank0: {
                "20": "00",
                "24": "17 2d 2e 27 28 29 17 23 2c 2d 2e 2f", // cushions, a pocket, punctuation
                "30": range(0x30, 0x5a),
                "58": "2b", // the cue ball
                "60": range(0x60, 0x7e),
            },
            bank1: { "01": "56 00 49 00 44 00 45 00 4f 00 00 00 50 00 4c 00" }, // VIDEO POOL
            draws: [0x0092, 0x00a5, 0x0125, 0x0138, 0x01a9, 0x0304, 0x0342, 0x0345, 0x04ab, 0x05a0, 0x05ae],
            sound: { slice: 1, gap: 1, turns: 1 },
            shift: 4,
            extra: `${VECTORS}${credit(28, 9)}
init:   lxi sp, 76cdh
        call vectors
        mvi a, 80h
        sta SHADOW
        call cls
        call start
; what was at 0005-0012, where the vectors are
        lxi h, 611h
        call text
        mvi c, 0ch
        call printc
        call 22h
        jmp 13h
text:   call print
        jmp sync
front:  call sync
        call credit
        jmp 0f803h
wait:   call sync
        jmp 0f803h
; the hidden screen comes out from under the curtain
reveal: mov c, m
        add b
        mov h, a
        mov a, c
        jmp put
auto:   call 23eh
        jmp sync
; a shot that misses took two words too many from the stack, and the game broke
; down after a hundred of them
aim:    pop h
        lxi sp, 76c0h
        push h
        jmp 301h
ready:  call hide
        jmp printc
setup:  call point
        jmp 0f803h
; the balls are placed by hand with the cursor of the monitor: here it is the
; cursor of the VG75
place:  push h
        lhld cursor
        call printc
        call show
        pop h
        jmp point
step:   call printc
point:  push h
        push d
        push psw
        call where
        mvi a, 80h
        sta 0c001h
        mov a, l
        adi INDENT
        sta 0c000h
        mov a, h
        sta 0c000h
        pop psw
        pop d
        pop h
        ret
; was CALL F81E: H = the line, L = the column
where:  lhld cursor
        lxi d, -SHADOW
        dad d
        lxi d, -78
        mvi a, -1
where1: inr a
        dad d
        jc where1
        lxi d, 78
        dad d
        mov h, a
        ret
; the score; the Partner's monitor leaves a space in C
score:  push b
        mvi c, 20h
        call printc
        pop b
; was CALL F815: prints A
hexa:   push psw
        rrc
        rrc
        rrc
        rrc
        call hexa1
        pop psw
hexa1:  push b
        ani 0fh
        adi 30h
        mov c, a
        call printc
        pop b
        ret
last:   call printc
        jmp sync
${PRINT}${PRINT_C}`,
        },
        manual: [
            { address: 0x0000, was: "CD 80 08", now: "C3 init", note: "без загрузки шрифта в плату" },
            { address: 0x0019, was: "CD 03 F8", now: "CD front", note: "экран готов, ждать клавишу" },
            ...[0x00d7, 0x00e1, 0x016d, 0x04d5, 0x04e9, 0x052c].map((address) => ({
                address,
                was: "CD 18 F8",
                now: "CD text",
                note: "вывод строки",
            })),
            { address: 0x00ee, was: "CC 3E 02", now: "CC auto", note: "расстановка шаров" },
            { address: 0x00fd, was: "CD 09 F8", now: "CD ready", note: "курсор в начало" },
            { address: 0x0115, was: "CD 01 03", now: "CD aim", note: "стек рос вверх с каждым промахом" },
            { address: 0x04ee, was: "CD 09 F8", now: "CD printc", note: "курсор в начало" },
            { address: 0x01f4, was: "4E 80 67 71", now: "CD reveal 00", note: "вывод на экран" },
            { address: 0x0262, was: "CD 03 F8", now: "CD setup", note: "расстановка вручную" },
            { address: 0x0280, was: "CD 09 F8", now: "CD place", note: "новый шар" },
            ...[0x0285, 0x0291, 0x02b4, 0x02bc, 0x02c4, 0x02cc].map((address) => ({
                address,
                was: "CD 09 F8",
                now: "CD step",
                note: "курсор",
            })),
            { address: 0x0294, was: "CD 1E F8", now: "CD where", note: "место курсора" },
            { address: 0x0361, was: "11 00 6F", now: "11 00 30", note: "копия экрана" },
            { address: 0x0371, was: "21 00 6F", now: "21 00 30", note: "копия экрана" },
            { address: 0x037e, was: "FE 76", now: "FE 37", note: "копия экрана" },
            { address: 0x049c, was: "CD 09 F8", now: "00 00 00", note: "вывод лишнего символа" },
            { address: 0x0532, was: "CD 09 F8 CD 15 F8", now: "CD score 00 00 00", note: "счёт" },
            { address: 0x053a, was: "CD 09 F8", now: "CD printc", note: "счёт" },
            { address: 0x053d, was: "CD 09 F8", now: "CD last", note: "счёт" },
            ...[0x08af, 0x08c1].map((address) => ({ address, was: "CD AB F7", now: "CD card", note: "звук" })),
        ],
    },
    {
        name: "hyper",
        format: "bip",
        card: {
            font: 0x015b,
            bank0: {
                "0A": "17 17 17", // a platform
                "30": "06 28 29 06 17 13 1c 02 13 5c 10", // the man flies right: a jet, a helmet, a gun
                "3B": "28 29 11 1c 07 17 11 04 2f 07 01", // and left
                "4A": "16 4f 4f 15 07 23 23 13", // the four creatures: eyes and teeth
                "52": "3c 30 30 3e 06 48 48 11",
                "5A": "28 40 40 29 28 00 57 57 29", // 5F is not used
                "63": "12 2a 2a 05 05 4d 4d 12",
                "6B": "16 15 12 16 05 15", // grass
                "10": "45 00 4e 00 52 00 47 00 59 00 0e 1d", // ENERGY
                "46": "1c 1c 2d 2e", // a shot
                "71": "5b 3d 5d", // a charge
            },
            bank1: {
                "31": "17 17 17 23 23 23", // waves in the name of the game
                "38": "42 43 53 00 43 4f 4d 50 41 4e 59 00 00 00 00 00 00", // BCS COMPANY
                "4D": "28 43 29",
                "68": "28 29 07 17 15 14 14 0e 1c", // a rocket
                "71": "2e 2e 2e 2a", // stars
            },
            draws: [
                0x11b5, 0x1950, 0x1970, 0x1b5d, 0x1b7d, 0x1b80, 0x1b83, 0x1b86, 0x1b89, 0x1b8c, 0x204f, 0x2052, 0x2055,
                0x2063, 0x2066, 0x2069, 0x206e, 0x2098, 0x209b, 0x209e, 0x20b0, 0x24b1,
            ],
            sound: { slice: 24, gap: 1400, turns: 9 },
            shift: 4,
            extra: `${VECTORS}${credit(16, 17)}
init:   lxi sp, 76cdh
        call vectors
        lxi h, guard
        shld 9
        call start
        jmp 1160h
${GUARD}title:  mvi a, BANK1
        call setbank
        call 1165h
        call sync
        jmp credit
begin:  mvi a, BANK0
        call setbank
        call 1c6ch
        jmp sync
win:    mvi a, BANK1
        call setbank
        call 20cfh
        jmp sync
; the next colour of a cell in the name of the game. The Partner called the music
; from the interrupt of every frame: here the loops look at the frame flag
wave:   inr m
        call show
        inx h
        mov a, l
        ani 7
        jnz 1188h
        call slice
        lda 0c001h
        ani 20h
        cnz 1889h
        jmp 1188h
wave2:  inr m
        call show
        jmp 24a9h
; the game looks over its screen for everything that moves
scan:   dcx h
        mov a, m
        ora a
        jnz 1b37h
        nop
        dcx h
        mov a, m
        ora a
        jnz 1b37h
        nop
        dcx h
        mov a, m
        ora a
        jnz 1b37h
        nop
        dcx h
        mov a, m
        ora a
        jnz 1b37h
        nop
        lda 0c001h
        ani 20h
        cnz 1c87h
        jmp scan
shot:   call show
        jmp 1e56h
; the background changed its colour: here the empty cells get dots and lose them
flash:  lxi h, 77beh + PICTURE - SHADOW
        lxi b, 21 * 78 - 14
flash1: mov a, m
        ora a
        jz flash2
        cpi 2eh
        jnz flash3
        mvi m, 0
        jmp flash3
flash2: mvi m, 2eh
flash3: inx h
        dcx b
        mov a, b
        ora c
        jnz flash1
        ret
`,
        },
        manual: [
            DROP_LOADER,
            { address: 0x11b0, was: "34 23 C3", now: "C3 wave", note: "вывод на экран, музыка" },
            ...[0x11dd, 0x18b0, 0x1907, 0x1a0b, 0x2103].map((address) => ({
                address,
                was: "CD AB F7",
                now: "00 00 00",
                note: "без платы",
            })),
            { address: 0x11e6, was: "CD 65 11", now: "CD title", note: "заставка" },
            ...[0x1869, 0x1c6f].map((address) => ({
                address,
                was: "36 00",
                now: "00 00",
                note: "не стирать векторы вывода",
            })),
            ...[0x11ec, 0x189e, 0x1a2d, 0x1cb4].map((address) => ({
                address,
                was: "FB",
                now: "00",
                note: "без прерываний",
            })),
            ...[0x1889, 0x1c87].map((address) => ({ address, was: "F3", now: "00", note: "без прерываний" })),
            ...[0x18c7, 0x18da, 0x2087, 0x20bb].map((address) => ({
                address,
                was: "CD AB F7",
                now: "CD card",
                note: "звук",
            })),
            { address: 0x18f1, was: "CD 2A F8", now: "00 00 00", note: "лишняя задержка" },
            { address: 0x1a10, was: "CD 09 F8", now: "00 00 00", note: "курсор МОНИТОРа" },
            { address: 0x1a2a, was: "CD 6C 1C", now: "CD begin", note: "игровой экран" },
            { address: 0x1b58, was: "2B C3 32", now: "C3 scan", note: "просмотр экрана и опрос кадра" },
            { address: 0x1e3e, was: "CD 56 1E", now: "CD shot", note: "вывод на экран" },
            { address: 0x1e4c, was: "CD 56 1E", now: "CD shot", note: "вывод на экран" },
            { address: 0x1e5c, was: "11 0F 00 CD 2A F8", now: "11 0C 00 CD pause", note: "задержка" },
            { address: 0x210c, was: "CD CF 20", now: "CD win", note: "победа" },
            { address: 0x24ad, was: "34 C3 A9", now: "C3 wave2", note: "вывод на экран" },
            { address: 0x24fa, was: "CD 2A F8", now: "CD flash", note: "вспышки" },
        ],
    },
    {
        name: "bank",
        format: "bip",
        card: {
            font: 0x015b,
            bank0: {
                "01": "23 17 23 2a 23", // colours that run over the name of the game
                "08": "3d", // a line
                "0B": "23", // bricks
                "0C": "28 29", // the ring of a key
                "12": "21 2d",
                "15": "2b 2d 2b 2b 2d 2b 21 24 21", // money
                "1E": "2a 2a", // an enemy
                "25": "00 00", // the sky in a window
                "2A": "00",
                "2D": "21 21 21", // a door
                "30": "00",
                "34": "2d",
            },
            bank1: {
                "01": "00 4d 00 41 00 4e 3a", // MAN
                "09": "00 53 43 4f 52 45 3a 00", // SCORE
                "11": "00 00 00 00 00 00 4c 28 43 29 50 00 00 00", // L(C)P
                "1F": "00 54 49 4d 00 45 3a 00", // TIME
                "27": "00 43 4f 50 59 52 49 47 48", // COPYRIGHT
                "30": "00 30 31 00 32 00 33 00 34 00 35 00 36 00 37 00 38 00 39", // digits
                "43": "54 00 00",
                "46": "70 7e 65 6c 6b 69 6e 00 6c 2e 77 2e 00", // the author
                "5A": "23",
                "63": "50 00",
                "67": "52 00 45 00 53 00 41 00 43 00", // PRESS SPACE
            },
            draws: [0x1522, 0x185f],
            sound: { slice: 24, gap: 500, turns: 9 },
            shift: 3,
            extra: `${VECTORS}${credit(29, 20)}
init:   lxi sp, 76cdh
        call vectors
        call start
        jmp 115bh
; the picture of the title has attributes: draw it all again
title:  mvi a, 80h
        sta SHADOW
        call move
        call sync
        jmp credit
; was CALL FB8F: HL..DE are filled with C
fill:   mov m, c
        mov a, h
        cmp d
        jnz fill1
        mov a, l
        cmp e
        rz
fill1:  inx h
        jmp fill
head:   call fill
        jmp sync
clear:  mov m, c
        call show
        mov a, h
        cmp d
        jnz clear1
        mov a, l
        cmp e
        rz
clear1: inx h
        jmp clear
; a line of a picture, HL..DE, goes to BC
line:   mov a, m
        push h
        mov h, b
        mov l, c
        call put
        pop h
        inx b
        mov a, h
        cmp d
        jnz line1
        mov a, l
        cmp e
        rz
line1:  inx h
        jmp line
; the lift moves only between the ceiling and the line above the panel
clip:   mov a, b
        cpi 79h
        jc 1775h
        mov a, c
        sui 84h
        mov a, b
        sbi 7dh
        jnc 1775h
        jmp 1760h
foe:    mov a, c
        call put
        mov a, l
        cpi 0fh
        ret
digit:  mvi a, BANK1
        call setbank
        ldax d
        call put
        inx h
        inx d
        ldax d
        call put
        inx h
        mvi a, BANK0
        jmp setbank
; the Partner called the music from the interrupt of every frame: here every pause
; looks at the frame flag
tick:   lda 0c001h
        ani 20h
        rz
        jmp 1b07h
; DE turns of 24 ticks
delay:  push d
delay1: call slice
        call tick
        mov a, e
        sui 72
        mov e, a
        mov a, d
        sbi 0
        mov d, a
        jnc delay1
        pop d
        ret
wave:   inx h
        shld 1b00h
        mov a, l
        ani 0fh
        rnz
        call slice
        jmp tick
tune:   call slice
        call tick
        lhld 1b86h
        ret
hush:   push h
        lxi h, 0
        shld voices
        shld voices + 2
        shld voices + 4
        pop h
        ret
alarm:  lxi h, 20200
        shld voices
        lxi h, 18500
        shld voices + 2
        lxi d, 5fffh
        call delay
        jmp 14a2h
thud:   lxi h, 20200
        shld voices
        lxi d, 2fffh
        call delay
        jmp 1846h
`,
        },
        manual: [
            DROP_LOADER,
            { address: 0x115b, was: "CD DF 16", now: "00 00 00", note: "без платы" },
            { address: 0x116d, was: "CD 0F F8", now: "CD title", note: "заставка" },
            { address: 0x117c, was: "11 FF 37", now: "11 FF 29", note: "задержка: пробег цветов дольше" },
            { address: 0x11a5, was: "01 00 83", now: "01 00 53", note: "карта здания: на РК по адресу 8300 порт" },
            { address: 0x11a8, was: "CD 0F F8", now: "CD move", note: "копирование карты" },
            { address: 0x11ff, was: "21 0D 7F 11 4D 7F", now: "21 D5 7D 11 15 7E", note: "линия, строка 23 вместо 27" },
            { address: 0x1207, was: "CD 8F FB", now: "CD fill", note: "заполнение" },
            { address: 0x120a, was: "21 CB 81 11 0B 82", now: "21 A9 7F 11 E9 7F", note: "линия, строка 29 вместо 36" },
            { address: 0x1212, was: "CD 8F FB", now: "CD head", note: "заполнение, вывод экрана" },
            { address: 0x1226, was: "21 4A 80", now: "21 C4 7E", note: "найденные деньги, строка 26 вместо 31" },
            { address: 0x122c, was: "21 34 81", now: "21 60 7F", note: "найденные ключи, строка 28 вместо 34" },
            { address: 0x1232, was: "21 22 86", now: "21 22 56", note: "место на карте" },
            ...[0x1274, 0x13ff, 0x140a, 0x1415].map((address) => ({
                address,
                was: "CD 8F FB",
                now: "CD clear",
                note: "очистка комнаты",
            })),
            { address: 0x1492, was: "3E C0 32", now: "C3 alarm", note: "звук" },
            { address: 0x1539, was: "71 7D FE 0F", now: "CD foe 00", note: "вывод на экран" },
            { address: 0x15e1, was: "2A 86 1B", now: "CD tune", note: "музыка до конца" },
            { address: 0x174a, was: "11 00 83", now: "11 F3 7F", note: "конец экрана" },
            { address: 0x174f, was: "CD 8F FB", now: "CD fill", note: "очистка экрана" },
            { address: 0x1760, was: "CD 0F F8", now: "CD line", note: "строка картинки" },
            { address: 0x1767, was: "78 FE 79", now: "C3 clip", note: "границы лифта" },
            { address: 0x17dd, was: "D5 1B 7A", now: "C3 delay", note: "задержка с музыкой" },
            { address: 0x1806, was: "1A 77 23 13 1A 77 23", now: "CD digit 00 00 00 00", note: "цифра" },
            { address: 0x1821, was: "11 43 00", now: "C3 hush", note: "тишина" },
            { address: 0x183a, was: "21 00 B0", now: "C3 thud", note: "звук" },
            { address: 0x1860, was: "23 22 00 1B", now: "CD wave 00", note: "заставка: музыка" },
            { address: 0x1b5b, was: "FB", now: "00", note: "без прерываний" },
            { address: 0x1b6c, was: "CD AB F7", now: "CD card", note: "звук" },
            { address: 0x1b79, was: "CD AB F7", now: "CD card", note: "звук" },
            { address: 0x1c3b, was: "9C", now: "8C", note: "дата обычными буквами" },
        ],
    },
    {
        name: "striker",
        format: "bip",
        card: {
            font: 0x015b,
            bank0: {
                "08": "42 43 53 00 43 4f 4d 50 41 4e 59 00 00 00 00 00 00 00 00 00 00 00 00", // BCS COMPANY
                "29": "2e", // stars and the sea on the title
                "34": "2d 00 2d 00 00 00 00 00 2d 00",
                "3E": "00 00 00 00 00 00 2b 00 00 00 00 00", // the sights
                "4A": "3a 2e 27 2f 2f 2f 2f 5c 5c 5c 5c", // buttons, a road
                "64": "3d 3d 3d 3d 3d 3d 2d 2d 2d 2d 2d 2d 2e 2e 2e 2e 2e 2e 2a 2a 2a",
                "02": "00",
                "05": "23",
            },
            bank1: {
                "02": "17", // the ground
                "04": "1d 17 17 17 3c", // a missile
                "09": "2a 2a 2a 2a 2a 2a 2e", // a bomb, wreckage, a bullet
                "10": "10 2d 2d 2d 2d 2b 2d 2d 2d 02 03 14 16 17 17 4f 00 15 00 02 07 13 01", // the helicopter
                "33": "17",
                "34": "09 00 09 00 2a 2a 2a", // a man stands and jumps, a hit
                "41": "2e",
                "60": "00",
                "74": "42 00 4f 00 4e 00 55 00 53 00 3a", // BONUS
            },
            draws: [
                0x11da, 0x11fe, 0x1231, 0x1241, 0x1b17, 0x1b83, 0x1b86, 0x1b89, 0x1b8c, 0x1b8f, 0x1b92, 0x1b95, 0x1b98,
                0x1b9b, 0x1b9e, 0x1ba7, 0x1baa, 0x1bad, 0x1bb0, 0x1bb3, 0x1bb6, 0x1bb9, 0x1bbc, 0x1bbf, 0x1bc2, 0x1bcc,
                0x1bcf, 0x1bd2, 0x1bd5, 0x1bd8, 0x1bdb, 0x1bde, 0x1be1, 0x1be4, 0x1be7, 0x1c08, 0x1d05, 0x1d08, 0x1d10,
                0x1d13, 0x1d22, 0x1d25, 0x1d2c, 0x1d2f, 0x1d53, 0x1dd0, 0x1dd3, 0x1dd6, 0x1dd9, 0x1ddc, 0x1de5, 0x1e9d,
                0x1ecf, 0x1f17, 0x1f28, 0x1f2b, 0x1f2e, 0x1f32, 0x1f35, 0x1f38, 0x1f42, 0x1f45, 0x1f48, 0x1f4f, 0x1f52,
                0x1f55, 0x1fc9, 0x1fd6, 0x1fdd, 0x1fe2, 0x1ff0, 0x1ff7, 0x1ffc, 0x200a, 0x2011, 0x2016, 0x201a, 0x201f,
                0x2023, 0x205e, 0x20b2, 0x20c0, 0x20d8, 0x2111, 0x211f, 0x2152, 0x2180, 0x2186, 0x2194, 0x21c2,
            ],
            sound: { slice: 60, gap: 300, turns: 1 },
            shift: 4,
            extra: `${VECTORS}${credit(20, 5)}
init:   lxi sp, 76cdh
        call vectors
        mvi a, BANK0
        call setbank
        call cls
        call start
        jmp 1160h
text:   lxi h, 78bah
        mvi a, PLAIN
        call setbank
        jmp credit
title:  mvi a, 80h
        sta SHADOW
        call 11c9h
        jmp sync
begin:  call 1b80h
        mvi a, BANK1
        call setbank
        jmp sync
win:    mvi a, PLAIN
        call setbank
        call cls
        lxi h, 21fch
        call print
        jmp sync
; the score, whose digits are in the text font
score:  call 1d67h
        mvi a, PLAIN
        call setbank
        lxi h, 7fe2h
        mvi c, 6
score1: call show
        inx h
        dcr c
        jnz score1
        mvi a, BANK1
        jmp setbank
; the Partner moved the missiles from the interrupt of every frame
tick:   lda 0c001h
        ani 20h
        rz
        jmp 1e05h
; everything on the ground moves one cell to the left: HL goes over the game's
; screen, BC over the picture, D is the page of the table
scroll: lxi h, 7a7bh
        lxi b, 7a7bh + PICTURE - SHADOW
        mvi d, BANK1
scroll1: mov a, m
        cpi 30h
        jc scroll5
        mov e, a
        dcx h
        dcx b
        mov a, m
        ora a
        jnz scroll3
scroll2: mov m, e
        ldax d
        stax b
scroll9: inx h
        inx b
        mvi m, 0
        xra a
        stax b
        inx h
        inx b
        jmp scroll1
scroll3: cpi 1           ; the edge of the picture
        jz scroll9
        cpi 18h         ; the helicopter
        jz 1d35h
        cpi 22h
        jz 1d35h
        cpi 26h
        jz 1d35h
        jmp scroll2
scroll4: inx h
        inx b
        jmp scroll1
scroll5: ora a
        jz scroll4
        cpi 2
        jz 1b5ah
        cpi 1           ; twice in every line
        cz tick
        jmp scroll4
fall1:  mov a, d
        call put
        pop h
        jmp 2058h
fall2:  mov a, d
        call put
        jmp 2058h
${PRINT}`,
        },
        manual: [
            DROP_LOADER,
            { address: 0x1167, was: "CD 09 F8", now: "CD cls", note: "очистка экрана" },
            ...[0x116d, 0x1a66, 0x21d1].map((address) => ({
                address,
                was: "CD AB F7",
                now: "00 00 00",
                note: "без платы",
            })),
            { address: 0x117e, was: "21 BA 78", now: "CD text", note: "дальше буквами" },
            { address: 0x13a6, was: "CD 09 F8", now: "CD cls", note: "очистка экрана" },
            { address: 0x13b4, was: "CD C9 11", now: "CD title", note: "заставка" },
            { address: 0x1a37, was: "CD 09 F8", now: "CD cls", note: "очистка экрана" },
            { address: 0x1a6c, was: "CD 80 1B FB", now: "CD begin 00", note: "игровой экран, без прерываний" },
            { address: 0x1b2c, was: "21 7B 7A", now: "C3 scroll", note: "сдвиг земли и опрос кадра" },
            ...[0x120a, 0x124b, 0x1c92, 0x1db0, 0x1e8a, 0x1eb5, 0x1ec2, 0x1f07, 0x1f7a].map((address) => ({
                address,
                was: "CD AB F7",
                now: "CD card",
                note: "звук",
            })),
            ...[0x1efb, 0x1f5e, 0x1f6d].map((address) => ({
                address,
                was: "CD AB F7",
                now: "00 00 00",
                note: "без платы",
            })),
            { address: 0x1f1d, was: "CD AB F7", now: "CD slice", note: "свист бомбы" },
            { address: 0x1c9c, was: "CD 67 1D", now: "CD score", note: "счёт" },
            { address: 0x2096, was: "CD 67 1D", now: "CD score", note: "счёт" },
            { address: 0x1dee, was: "21 00 00", now: "C9 00 00", note: "не стирать векторы вывода" },
            ...[0x1d35, 0x1e05, 0x21cd].map((address) => ({ address, was: "F3", now: "00", note: "без прерываний" })),
            { address: 0x1e46, was: "FB", now: "00", note: "без прерываний" },
            { address: 0x206a, was: "72 E1 C3", now: "C3 fall1", note: "вывод на экран" },
            { address: 0x206f, was: "E1 72 C3 58", now: "E1 C3 fall2", note: "вывод на экран" },
            { address: 0x21ef, was: "CD 18 F8", now: "CD win", note: "поздравление" },
        ],
    },
    {
        name: "tank1313",
        format: "bip",
        card: {
            font: 0x015b,
            bank0: {
                "41": "0b 00 1d 00 0e 00 0f 00", // arrows
                "4C": "21 0f 2e", // the pointer of the map's resource, a cell of the map
                "61": "2f 2d 2d 5c", // a sign of peace
                "67": "5c 2d 2d 2f",
            },
            bank1: {
                "01": "1b 16 15 1b 1b 17 1b 17 17 1b 1b 07 17 1b", // the tank looks up and down: tracks, a turret
                "0F": "1c 16 15 14", // to the right
                "13": "13 1b",
                "15": "1c 07 13 03",
                "19": "14 16 15 1c", // to the left
                "1F": "03 07 13 1c",
                "1D": "2a 2e", // an explosion
                "23": "2a 2e",
                "25": "5c 1b 1b 2f", // a compass
                "2B": "2f 1b 1b 5c",
                "41": "1b 13 07 15 16 1c", // frames and lamps
                "52": "13 4f 07", // a house
                "58": "11 48 06",
                "30": "30 31 32 33 34 35 36 37 38 39 3a 2d",
                "4A": "2e",
                "4D": "4f 2d", // a key
                "5B": "2a 2b 2b 2a", // fire
                "60": "60 61 62 63 64 65 66 67 68 69 6a 6b 6c 6d 6e 6f",
                "70": "70 71 72 73 74 75 76 77 78 79 7a 7b 7c 7d 7e 23", // letters, a wall
            },
            draws: [0x1b28, 0x2177, 0x217d, 0x2193, 0x2196, 0x219c, 0x219f, 0x22b2, 0x22b5],
            sound: { slice: 40, gap: 1200, turns: 6 },
            shift: 5,
            extra: `${VECTORS}${credit(4, 24)}
init:   lxi sp, 76cdh
        call vectors
        mvi a, 0c3h
        sta 18h
        sta 20h
        lxi h, play_on
        shld 19h
        lxi h, play_off
        shld 21h
        mvi a, BANK1
        call setbank
        call start
        jmp 1900h
; the Partner plays the music from the interrupt of every frame: EI and DI became
; RST 3 and RST 4 with this flag
play_on: push psw
        mvi a, 1
        jmp play_set
play_off: push psw
        xra a
play_set: sta playing
        pop psw
        ret
playing: db 0
tick:   lda playing
        ora a
        rz
        lda 0c001h
        ani 20h
        rz
        jmp 1995h
beat:   call slice
        jmp tick
begin:  call 2125h
        call sync
        jmp credit
; the end of 1BF9, the address of a cell: the map lay after the screen, at 8000
place:  mov a, l
        sui 0a9h
        mov a, h
        sbi 7fh
        jc place1
        mov a, h
        sui 50h
        mov h, a
place1: pop d
        pop b
        pop psw
        ret
; was 21FA: fire has two phases
flames: push h
        lxi h, 7859h
flames1: mov a, m
        cpi 5bh
        jc flames2
        cpi 5fh
        jnc flames2
        sui 5bh
        xri 2
        adi 5bh
        call put
flames2: inx h
        mov a, l
        ani 3fh
        cz beat
        mov a, h
        cpi 7ch
        jnz flames1
        mov a, l
        cpi 56h
        jnz flames1
        pop h
        ret
boom:   call card
        mov a, l
        ani 1
        rz
        jmp slice
; a line of the baggage: a name, a number, the attribute after them
hud:    call print
        lhld cursor
        pop psw
        push psw
        rrc
        rrc
        rrc
        rrc
        call hud2
        pop psw
        call hud2
        inx h
        mvi m, 80h
        mvi a, PLAIN
        call setbank
        mvi c, 11
hud1:   call show
        dcx h
        dcr c
        jnz hud1
        mvi a, BANK1
        call setbank
        pop b
        pop h
        ret
hud2:   ani 0fh
        adi 30h
        mov m, a
        inx h
        ret
lucky:  call print
        jmp sync
plan:   call print
        mvi a, BANK0
        call setbank
        jmp sync
planc:  push h
        lhld cursor
        mov a, c
        call put
        inx h
        shld cursor
        pop h
        ret
planned: pop d
        pop h
        mvi a, BANK1
        jmp setbank
${PRINT}`,
        },
        manual: [
            DROP_LOADER,
            { address: 0x1668, was: "01", now: "00", note: "лишний знак в подсказке" },
            ...[0x193f, 0x1aeb, 0x1dcd, 0x2249, 0x22d3, 0x22e0].map((address) => ({
                address,
                was: "F3",
                now: "E7",
                note: "музыка выключена: RST 4 вместо DI",
            })),
            ...[0x1967, 0x1993, 0x19e3, 0x224d].map((address) => ({
                address,
                was: "FB",
                now: "DF",
                note: "музыка включена: RST 3 вместо EI",
            })),
            { address: 0x1995, was: "F3", now: "00", note: "без прерываний" },
            ...[0x195b, 0x19f5, 0x1a16, 0x1a4f, 0x21b1, 0x22cc].map((address) => ({
                address,
                was: "CD AB F7",
                now: "CD card",
                note: "звук",
            })),
            ...[0x1acb, 0x1ad1, 0x1ad4, 0x22d7].map((address) => ({
                address,
                was: "CD AB F7",
                now: "00 00 00",
                note: "без платы",
            })),
            { address: 0x1afb, was: "CD 09 F8", now: "CD cls", note: "очистка экрана" },
            {
                address: 0x1afe,
                was: "21 69 A6 11 B0 AD",
                now: "21 A9 11 11 F0 18",
                note: "картинка на месте из файла, без пересылки",
            },
            { address: 0x1b07, was: "CD 0F F8", now: "CD move", note: "копирование картинки" },
            { address: 0x1b0f, was: "CD 25 21", now: "CD begin", note: "вывод экрана" },
            { address: 0x1bcd, was: "3E FF 3D C2 CF 1B", now: "CD beat CD beat", note: "задержка с музыкой" },
            { address: 0x1bf4, was: "CD FA 21", now: "CD flames", note: "огонь" },
            { address: 0x1c17, was: "D1 C1 F1", now: "C3 place", note: "карта этажа в ОЗУ: на РК за экраном порты" },
            { address: 0x1df3, was: "CD AB F7", now: "CD boom", note: "взрыв" },
            ...[0x20ce, 0x20f0, 0x2101].map((address) => ({
                address,
                was: "32 54 76",
                now: "00 00 00",
                note: "ячейка МОНИТОРа Партнёра",
            })),
            { address: 0x20d8, was: "CD 18 F8", now: "C3 hud", note: "строка багажника" },
            { address: 0x2116, was: "CD 18 F8", now: "CD lucky", note: "надпись" },
            { address: 0x2126, was: "21 F7 7F", now: "21 F7 2F", note: "карта этажа в ОЗУ" },
            { address: 0x212d, was: "FE A0", now: "FE 50", note: "карта этажа в ОЗУ" },
            ...[0x213f, 0x21bf].map((address) => ({ address, was: "CD 18 F8", now: "CD plan", note: "карта" })),
            ...[0x2161, 0x21db].map((address) => ({
                address,
                was: "CD 18 F8",
                now: "CD print",
                note: "следующая строка карты",
            })),
            ...[0x2153, 0x21c9].map((address) => ({ address, was: "CD 09 F8", now: "CD planc", note: "клетка карты" })),
            { address: 0x21ea, was: "D1 E1 C9", now: "C3 planned", note: "конец карты" },
            { address: 0x22da, was: "C3 36 F8", now: "C3 00 F8", note: "выход в МОНИТОР" },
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
    {
        name: "cavecobra",
        format: "rkp",
        text: [[0x017c, 0x01b0]],
        attributes: [0x0072, 0x0077, 0x007c, 0x0086, 0x008b, 0x0770, 0x0792, 0x079a],
        extra: `
; was FA9D in the monitor of the Partner: HL..DE to BC, a byte in the same time
copy:   mov a, m
        stax b
        inx b
        xthl
        xthl
        nop
        mov a, h
        cmp d
        jnz copy1
        mov a, l
        cmp e
        rz
copy1:  inx h
        jmp copy
; Every hit and every new game left something on the stack, and after some twenty
; games it reached the variables of the monitor
boot:   lxi sp, 76cfh
        call hide
        lxi h, 0c001h
        jmp 2bh
flight: lxi sp, 76cfh
        call 678h
        jmp 564h
${PRINT_TEXT}${CAVE}`,
        manual: [
            { address: 0x0009, was: "C3 09 F8", now: "C3 putc", note: "вывод на 5 знаков левее" },
            { address: 0x000c, was: "C3 18 F8", now: "C3 print", note: "вывод на 5 знаков левее" },
            { address: 0x0015, was: "C3 9D FA", now: "C3 copy", note: "сдвиг строки" },
            { address: 0x001e, was: "11 50 02", now: "11 69 01", note: "пауза той же длины" },
            { address: 0x0028, was: "21 01 D8", now: "C3 boot", note: "ВГ75, сброс стека" },
            { address: 0x0034, was: "36 F9", now: "36 F3", note: "длина строки ТВ" },
            { address: 0x0040, was: "21 08 DB", now: "21 08 E0", note: "ВТ57" },
            { address: 0x01cb, was: "6F 6D 70 61 6E 79", now: "4F 4D 50 41 4E 59", note: "латинские буквы" },
            { address: 0x0561, was: "CD 78 06", now: "C3 flight", note: "сброс стека" },
            { address: 0x08f4, was: "7E 23 22 0A 75", now: "CD step 00 00", note: "форма пещеры" },
            { address: 0x0092, was: "36 36", now: "36 14", note: "полоса из символов РК" },
            { address: 0x00a1, was: "36 36", now: "36 14", note: "полоса из символов РК" },
        ],
    },
    {
        name: "spacesaver",
        format: "rkp",
        text: [
            [0x0fdd, 0x0fff],
            [0x1511, 0x1593],
            [0x1598, 0x15fe],
            [0x1603, 0x160c],
            [0x1613, 0x1644],
            [0x1645, 0x1688],
            [0x168e, 0x16a5],
            [0x16ad, 0x16c1],
            [0x16c9, 0x16f4],
            [0x16fa, 0x171c],
            [0x1735, 0x1806],
            [0x1830, 0x1858],
            [0x185f, 0x1873],
            [0x1878, 0x18af],
        ],
        attributes: [
            ...[0x002a, 0x002f, 0x0089, 0x02fa, 0x035a, 0x04e3, 0x04e8, 0x0778, 0x0afc, 0x0b01, 0x0b3d, 0x0b66],
            ...[0x0e7a, 0x0ed3, 0x0ede, 0x0f07, 0x1011, 0x101a, 0x1028, 0x102d, 0x1086, 0x10a4, 0x10b5, 0x10d8],
            ...[0x0d86, 0x0d87, 0x0d89, 0x10dd, 0x10e5, 0x1155, 0x115b, 0x1594, 0x1597, 0x15ff, 0x1602, 0x160d, 0x1612],
        ],
        extra: `
; was STA D903: 3 and 2 move the speaker, 1 and 0 the output to the tape
speaker: push psw
        cpi 2
        jc tape
        jz closed
        ei
        pop psw
        ret
closed: di
        pop psw
        ret
tape:   sta 8003h
        pop psw
        ret
quit:   call 0f82dh
        jmp 0f86ch
; was F82D: the Partner's monitor sets visible attributes, each takes a cell
video:  call 0f82dh
        lxi h, 0c001h
        mvi m, 0
        dcx h
        mvi m, 4dh
        mvi m, 1dh
        mvi m, 99h
        mvi m, 0d3h
        inx h
        mvi m, 27h
        ret
${PRINT_TEXT}`,
        manual: [
            ...[0x0196, 0x01aa, 0x117c, 0x1187].map((address) => ({
                address,
                was: "32 03 D9",
                now: "CD speaker",
                note: "звук",
            })),
            ...[0x02f0, 0x05e7, 0x0a5c, 0x0c40, 0x1080, 0x0d88].map((address) => ({
                address,
                was: "33",
                now: "27",
                note: "точка вместо цифры 3",
            })),
            ...[0x00f3, 0x121e, 0x1242, 0x124a, 0x1257, 0x125e, 0x1265].map((address) => ({
                address,
                was: "CD 18 F8",
                now: "CD print",
                note: "вывод на 5 знаков левее",
            })),
            ...[0x0002, 0x1215, 0x1224].map((address) => ({
                address,
                was: "CD 09 F8",
                now: "CD putc",
                note: "очистка экрана",
            })),
            { address: 0x0fd7, was: "CD 2D F8", now: "CD video", note: "видимые атрибуты" },
            { address: 0x0b0b, was: "CD", now: "C9", note: "без проверки контрольной суммы МОНИТОРом" },
            { address: 0x0e7e, was: "21 01 D8", now: "21 01 C0", note: "ВГ75" },
            { address: 0x0e8a, was: "36 58", now: "36 53", note: "длина строки ТВ" },
            { address: 0x0e98, was: "21 08 DB", now: "21 08 E0", note: "ВТ57" },
            { address: 0x0fd3, was: "CD 2D F8", now: "C3 quit", note: "выход в МОНИТОР" },
            { address: 0x1056, was: "36 7F", now: "36 00", note: "пустой экран инструкции" },
            { address: 0x109f, was: "3C", now: "00", note: "атрибут без набора символов" },
        ],
    },
];
