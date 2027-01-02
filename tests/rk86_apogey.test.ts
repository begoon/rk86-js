import { expect, test } from "bun:test";
import { I8080 } from "../src/lib/core/i8080.js";
import {
  APOGEY,
  computerOfFile,
  MIKROSHA,
} from "../src/lib/core/rk86_computers.js";
import { Keyboard } from "../src/lib/core/rk86_keyboard.js";
import type { Machine } from "../src/lib/core/rk86_machine.js";
import { Memory } from "../src/lib/core/rk86_memory.js";
import { Runner } from "../src/lib/core/rk86_runner.js";
import { Screen } from "../src/lib/core/rk86_screen.js";
import {
  rk86_snapshot,
  rk86_snapshot_restore,
} from "../src/lib/core/rk86_snapshot.js";
import { Timer } from "../src/lib/core/rk86_timer.js";
import { TimerMix } from "../src/lib/core/rk86_timer_sound.js";
import { runIn86rk } from "../tools/86rk_compare.js";
import { hasComputerRom } from "../tools/computer_rom.js";
import { loadProgram, runHere } from "../tools/emu80_compare.js";

const DI = 0xf3;
const EI = 0xfb;

function build(computer = APOGEY): Machine {
  const io = { input: () => 0, output: () => {}, interrupt: () => {} };
  const machine = {
    io,
    keyboard: new Keyboard(),
    log: () => {},
    ui: {},
  } as unknown as Machine;
  Object.assign(machine.ui, {
    update_video_memory_address() {},
    update_screen_geometry() {},
    resize_canvas() {},
  });
  machine.memory = new Memory(machine);
  machine.cpu = new I8080(machine);
  machine.screen = new Screen(machine);
  machine.runner = new Runner(machine);
  machine.memory.set_computer(computer);
  return machine;
}

// Runs one instruction, then NOPs.
function execute({ memory, cpu, runner }: Machine, opcode: number): void {
  memory.write_raw(0x100, opcode);
  memory.write_raw(0x101, 0xc3); // JMP 0101
  memory.write_raw(0x102, 0x01);
  memory.write_raw(0x103, 0x01);
  cpu.jump(0x100);
  runner.run_until(runner.total_ticks + 1);
}

const frames = ({ runner }: Machine, count: number) =>
  runner.run_until(runner.total_ticks + (count * runner.FREQ) / 50);

function program_screen({ memory }: Machine): void {
  memory.write(0xef01, 0x00);
  for (const byte of [0x4d, 0x1d, 0x99, 0x93]) memory.write(0xef00, byte);
}

test("the INTE line chooses the character set, from the next retrace", () => {
  const machine = build();
  program_screen(machine);
  frames(machine, 2);
  execute(machine, EI);
  expect(machine.screen.charset).toBe(0);
  frames(machine, 2);
  expect(machine.screen.charset).toBe(1);
  execute(machine, DI);
  frames(machine, 2);
  expect(machine.screen.charset).toBe(0);
});

test("RESET turns INTE off, and on the Mikrosha INTE means nothing", () => {
  const apogey = build();
  program_screen(apogey);
  execute(apogey, EI);
  frames(apogey, 2);
  apogey.runner.reset();
  expect([apogey.cpu.iff, apogey.screen.inte]).toEqual([0, 0]);

  const mikrosha = build(MIKROSHA);
  execute(mikrosha, EI);
  frames(mikrosha, 2);
  expect(mikrosha.screen.charset).toBe(0);
});

test("the DMA hears writes in all of F000-FFFF", () => {
  const { memory } = build();
  memory.write(0xff08, 0x80);
  memory.write(0xff04, 0xd0);
  memory.write(0xff04, 0xe1);
  memory.write(0xff05, 0x23);
  memory.write(0xff05, 0x49);
  expect(memory.video_memory_base).toBe(0xe1d0);
});

test("the speaker gets the three counters mixed, in the order of their edges", () => {
  const timer = new Timer();
  const mix = new TimerMix(timer);
  const edges: [number, number][] = [];
  mix.out = (level, time) => edges.push([time, level]);
  const start = (counter: number, count: number) => {
    timer.write(3, (counter << 6) | 0x36, 0);
    timer.write(counter, count & 0xff, 0);
    timer.write(counter, count >> 8, 0);
  };
  start(0, 200);
  start(1, 300);
  mix.changed(0);
  mix.sync(300);
  expect(edges).toEqual([
    [0, 1],
    [101, 0.5],
    [151, 0],
    [201, 0.5],
  ]);
});

test("a snapshot keeps the character set and the counters", () => {
  const from = build();
  program_screen(from);
  execute(from, EI);
  frames(from, 2);
  for (const [register, byte] of [
    [3, 0x76],
    [1, 0xe8],
    [1, 0x03],
  ])
    from.memory.write(0xec00 + register, byte);
  const to = build(MIKROSHA);
  expect(rk86_snapshot_restore(rk86_snapshot(from, "test"), to)).toBe(true);
  expect(to.memory.computer).toBe(APOGEY);
  expect([to.screen.charset, to.screen.inte]).toEqual([1, 1]);
  expect(to.memory.timer!.state(1, to.runner.total_ticks).count).toBe(1000);
});

test(".rka is a file of the Apogey", () =>
  expect(computerOfFile("XTRO.RKA")).toBe(APOGEY));

// Needs `just apogey-rom`.
test.skipIf(!hasComputerRom("apogey"))(
  "an original game looks as in the 86rk.ru emulator",
  async () => {
    const program = loadProgram("kolobok.rka", APOGEY);
    const [there] = await runIn86rk(program, [3]);
    const same = runHere(program, [there.ticks])
      .flat()
      .some(({ rows }) => rows.join("\n") === there.rows.join("\n"));
    expect(there.rows.join("").trim().length).toBeGreaterThan(50);
    expect(same).toBe(true);
  },
);
