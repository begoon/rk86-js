import type { Machine } from "./rk86_machine.js";

// --- RK86 byte → Unicode character mapping ---
// Built from rk86_font.bmp analysis.
// 0x00-0x1F: pseudo-graphics (block elements)
// 0x20-0x5F: standard ASCII
// 0x60-0x7F: Russian Cyrillic (uppercase)
// 0x80-0xFF: same as 0x00-0x7F (inverse video on real hardware)

const charMap: Record<number, string> = {
    0x00 /* empty       */: " ",
    0x01 /* ▘ top-left  */: "▘",
    0x02 /* ▝ top-right */: "▝",
    0x03 /* ▀ top-half  */: "▀",
    0x04 /* ▗ bot-right */: "▗",
    0x05 /* ▚ diagonal  */: "▚",
    0x06 /* ▐ right-half*/: "▐",
    0x07 /* ▜ 3/4       */: "▜",
    0x08 /* empty       */: " ",
    0x09 /* flower      */: "✿",
    0x0a /* empty       */: " ",
    0x0b /* ↑ arrow up  */: "↑",
    0x0c /* empty       */: " ",
    0x0d /* empty       */: " ",
    0x0e /* ▶ arrow rght*/: "▶",
    0x0f /* ▼ arrow down*/: "▼",
    0x10 /* ▖ bot-left  */: "▖",
    0x11 /* ▌ left-half */: "▌",
    0x12 /* ▞ diagonal  */: "▞",
    0x13 /* ▛ 3/4       */: "▛",
    0x14 /* ▄ bot-half  */: "▄",
    0x15 /* ▙ 3/4       */: "▙",
    0x16 /* ▟ 3/4       */: "▟",
    0x17 /* █ full block*/: "█",
    0x18 /* empty       */: " ",
    0x19 /* empty       */: " ",
    0x1a /* empty       */: " ",
    0x1b /* │ vert line */: "│",
    0x1c /* ─ horiz line*/: "─",
    0x1d /* ◀ arrow left*/: "◀",
    0x1e /* ⌐ connector */: "⌐",
    0x1f /* empty       */: " ",

    0x20 /* space       */: " ",
    0x21 /* !           */: "!",
    0x22 /* "           */: '"',
    0x23 /* #           */: "#",
    0x24 /* $           */: "$",
    0x25 /* %           */: "%",
    0x26 /* &           */: "&",
    0x27 /* '           */: "'",
    0x28 /* (           */: "(",
    0x29 /* )           */: ")",
    0x2a /* *           */: "*",
    0x2b /* +           */: "+",
    0x2c /* ,           */: ",",
    0x2d /* -           */: "-",
    0x2e /* .           */: ".",
    0x2f /* /           */: "/",

    0x30 /* 0           */: "0",
    0x31 /* 1           */: "1",
    0x32 /* 2           */: "2",
    0x33 /* 3           */: "3",
    0x34 /* 4           */: "4",
    0x35 /* 5           */: "5",
    0x36 /* 6           */: "6",
    0x37 /* 7           */: "7",
    0x38 /* 8           */: "8",
    0x39 /* 9           */: "9",
    0x3a /* :           */: ":",
    0x3b /* ;           */: ";",
    0x3c /* <           */: "<",
    0x3d /* =           */: "=",
    0x3e /* >           */: ">",
    0x3f /* ?           */: "?",

    0x40 /* @           */: "@",
    0x41 /* A           */: "A",
    0x42 /* B           */: "B",
    0x43 /* C           */: "C",
    0x44 /* D           */: "D",
    0x45 /* E           */: "E",
    0x46 /* F           */: "F",
    0x47 /* G           */: "G",
    0x48 /* H           */: "H",
    0x49 /* I           */: "I",
    0x4a /* J           */: "J",
    0x4b /* K           */: "K",
    0x4c /* L           */: "L",
    0x4d /* M           */: "M",
    0x4e /* N           */: "N",
    0x4f /* O           */: "O",

    0x50 /* P           */: "P",
    0x51 /* Q           */: "Q",
    0x52 /* R           */: "R",
    0x53 /* S           */: "S",
    0x54 /* T           */: "T",
    0x55 /* U           */: "U",
    0x56 /* V           */: "V",
    0x57 /* W           */: "W",
    0x58 /* X           */: "X",
    0x59 /* Y           */: "Y",
    0x5a /* Z           */: "Z",
    0x5b /* [           */: "[",
    0x5c /* \           */: "\\",
    0x5d /* ]           */: "]",
    0x5e /* ^           */: "^",
    0x5f /* _           */: "_",

    0x60 /* Ю           */: "Ю",
    0x61 /* А           */: "А",
    0x62 /* Б           */: "Б",
    0x63 /* Ц           */: "Ц",
    0x64 /* Д           */: "Д",
    0x65 /* Е           */: "Е",
    0x66 /* Ф           */: "Ф",
    0x67 /* Г           */: "Г",
    0x68 /* Х           */: "Х",
    0x69 /* И           */: "И",
    0x6a /* Й           */: "Й",
    0x6b /* К           */: "К",
    0x6c /* Л           */: "Л",
    0x6d /* М           */: "М",
    0x6e /* Н           */: "Н",
    0x6f /* О           */: "О",

    0x70 /* П           */: "П",
    0x71 /* Я           */: "Я",
    0x72 /* Р           */: "Р",
    0x73 /* С           */: "С",
    0x74 /* Т           */: "Т",
    0x75 /* У           */: "У",
    0x76 /* Ж           */: "Ж",
    0x77 /* В           */: "В",
    0x78 /* Ь           */: "Ь",
    0x79 /* Ы           */: "Ы",
    0x7a /* З           */: "З",
    0x7b /* Ш           */: "Ш",
    0x7c /* Э           */: "Э",
    0x7d /* Щ           */: "Щ",
    0x7e /* Ч           */: "Ч",
    0x7f /* █ full block*/: "█",
};

// 0x80-0xFF: inverse video mirror of 0x00-0x7F
for (let i = 0; i < 128; i++) charMap[0x80 + i] = charMap[i];

// The second character set of the Mikrosha: frames and figures, and small Russian
// letters in place of the Latin ones.
const SECOND_SET = [
    " ┛┏┓┣┫┳┻┃━ ╋┗ ↓↑→←♥♠♣♦★⚐··☉··✿··",
    " !\"#$%&'()*+,-./0123456789:;<=>?",
    "юабцдефгхийклмнопярстужвьызшэщч█",
    "ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧ█",
].join("");

export function second_set_char(byte: number): string {
    return SECOND_SET[byte & 0x7f];
}

// The second character set of the Apogey, for rows of 4 scan lines: 00-3F are blocks of
// 3x2 dots, the rest are lines and patterns. The nearest quarters of a character.
const APOGEY_SECOND_SET = [
    " ▘▀▀▝▀▀▀▖▌▛▛▞▛▛▛▄▙██▟███▄▙██▟███",
    "▗▚▜▜▐▜▜▜▄▙██▟███▄▙██▟███▄▙██▟███",
    "▘▘▌▛▞▟▐▗▗▖▖▌▙▚▜▐▝▝▌▌▌▐▐▐────▚▞▛▙",
    "▜▟█▙▟▛▜██▌▐▌▐██▘▖▝▗███████████▒▒",
].join("");

export function apogey_second_set_char(byte: number): string {
    return APOGEY_SECOND_SET[byte & 0x7f];
}

// The symbols of the character set the machine shows now.
export function screen_char({ memory, screen }: Machine): (byte: number) => string {
    if (!screen.charset) return rk86char;
    return memory.computer.charset_inte ? apogey_second_set_char : second_set_char;
}

export function rk86char(byte: number): string {
    return charMap[byte & 0xff] ?? "·";
}
