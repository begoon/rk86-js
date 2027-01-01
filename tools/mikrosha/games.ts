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
  // Last address to keep, when the file's tail is not part of the program.
  end?: number;
  manual?: ManualPatch[];
}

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
];
