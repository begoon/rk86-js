// Error messages and speed of the BASICs: bun research/languages-origin/bench.ts
// Runs the bare CPU with monitor calls trapped, so times are CPU ticks at
// 1.78 MHz without DMA slowdown.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { I8080 } from "../../src/lib/core/i8080.js";

const FILES = join(import.meta.dir, "../../static/files");
const BASICS = [
  "BASIC80.RKR",
  "BASMIC.RKR",
  "BASICSERVICE.RKR",
  "BS_PSF.RKR",
  "BS_M_OLD.RKR",
  "BASIC_OK.PKI",
  "BASICPC.RKR",
  "BAS_MICR.PKI",
];
const PUTC_TICKS = 1000;

function session(name: string) {
  const memory = new Uint8Array(0x10000);
  let file = readFileSync(join(FILES, name));
  if (file[0] === 0xe6) file = file.subarray(1);
  const start = file[0] * 256 + file[1];
  memory.set(file.subarray(4, 4 + file[2] * 256 + file[3] - start + 1), start);
  memory.set(readFileSync(join(FILES, "mon32.bin")).subarray(0, 2048), 0xf800);
  memory[0x7631] = 0xff; // top of RAM as set by the monitor
  memory[0x7632] = 0x75;

  const cpu = new I8080({
    memory: {
      read: (address: number) => memory[address & 0xffff],
      write: (address: number, value: number) => {
        if ((address & 0xffff) < 0xe000) memory[address & 0xffff] = value;
      },
    },
    io: { input: () => 0xff, output: () => {}, interrupt: () => {} },
  } as unknown as ConstructorParameters<typeof I8080>[0]);
  cpu.jump(start);
  cpu.sp = 0x75ff;

  let output = "";
  const keys: number[] = [];
  const print = (code: number) => {
    output +=
      code === 10 ? "\n" : code < 32 ? "" : String.fromCharCode(code & 127);
  };
  // Runs until the program waits for a key; returns the ticks spent.
  function run(limit = 4e9): number {
    let ticks = 0;
    while (ticks < limit) {
      switch (cpu.pc) {
        case 0xf803: // read a key
          if (!keys.length) return ticks;
          cpu.set_a(keys.shift()!);
          break;
        case 0xf81b: // key code without waiting
          cpu.set_a(keys.length ? keys[0] : 0xff);
          break;
        case 0xf812: // key status: not pressed
          cpu.set_a(0);
          cpu.zf = 1;
          break;
        case 0xf809: // print C
        case 0xf80f:
          print(cpu.c());
          ticks += PUTC_TICKS;
          break;
        case 0xf818: // print the string at HL
          for (let address = cpu.hl(); memory[address]; address++)
            print(memory[address]);
          break;
        case 0xf80c:
        case 0xf82d:
          break;
        case 0xf800:
        case 0xf86c:
          throw new Error(`${name}: left to the monitor`);
        default:
          ticks += cpu.instruction();
          continue;
      }
      cpu.pc = cpu.ret();
    }
    throw new Error(`${name}: tick limit`);
  }
  function type(text: string): { seconds: number; output: string } {
    output = "";
    for (const char of text) keys.push(char.charCodeAt(0));
    const seconds = run() / 1777777;
    return { seconds, output: output.replace(/\s+/g, " ").trim() };
  }
  run();
  return type;
}

const PROGRAMS: Record<string, string[]> = {
  "FOR/NEXT": ["10 FOR I=1 TO 3000", "20 NEXT I", "30 PRINT I"],
  arithmetic: [
    "10 A=0",
    "20 FOR I=1 TO 1000",
    "30 A=A+I*2/3",
    "40 NEXT I",
    "50 PRINT A",
  ],
  "SIN*LOG": [
    "10 A=0",
    "20 FOR I=1 TO 200",
    "30 A=A+SIN(I)*LOG(I)",
    "40 NEXT I",
    "50 PRINT A",
  ],
};

for (const name of BASICS) {
  const type = session(name);
  type("Y");
  type("\r");
  console.log(`== ${name}`);
  for (const line of ["PRINT 1/0", "GOTO 5", "LET A=5:PRINT A"])
    console.log(`  ${type(line + "\r").output}`);
  for (const [title, lines] of Object.entries(PROGRAMS)) {
    type("NEW\r");
    for (const line of lines) type(line + "\r");
    const result = type("RUN\r");
    console.log(`  ${title}: ${result.seconds.toFixed(2)} s, ${result.output}`);
  }
}
