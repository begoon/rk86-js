# Микро-80 and Радио-86РК: two answers to the same question

Both machines are Intel 8080 computers for home builders, designed in the same
Moscow institute (МИЭМ) by overlapping teams and published in the same
magazine, «Радио»: Микро-80 in 1983, Радио-86РК in 1986. They share a CPU, a
character generator, a keyboard method, a tape format and most of a ROM API.
Almost everything between those parts is different.

**The short version.** Микро-80 is a bus with cards on it: every function has
its own hardware, and the CPU is never interrupted. Радио-86РК is a single
circuit in which one mechanism, display DMA, also refreshes the memory. That
cut the machine from roughly 100-145 chips to 29. The price was about a quarter
of the CPU time, half of the address space, and a display that must be switched
off to use the tape.

How to read the claims: statements about the hardware come from the original
articles unless noted. **[derived]** marks what I calculated or inferred from
schematics, ROM bytes or listings. None of it was measured on real hardware.

## 1. Background

| | Микро-80 | Радио-86РК |
|---|---|---|
| Published | «Радио» 1983, № 2-12 | «Радио» 1986, № 4-9 |
| Authors | Г. Зеленко, В. Панов, С. Попов | Д. Горшков, Г. Зеленко, Ю. Озеров, С. Попов |
| First prototype | 1979 | about 1985 |
| Purpose | teach microprocessors, grow by modules | be built by as many people as possible |
| Industrial versions | none | Микроша and many other clones |

Popov's memoir [1] explains the difference in style. The 1979 prototype had
4 KB of static RAM, a Videoton-340 terminal on a serial port and a paper tape
reader; the boot loader was toggled in by hand every morning. He calls the
design a repetition of the "bus and module" architecture of minicomputers, and
says there seemed to be no alternative.

The second machine began with a 1985 rumour of a contest for a school computer:
one board, minimum chips, keyboard in the case. What made it possible was a new
part, the КР580ВГ75, a Soviet i8275. Popov had wanted the full chip set and an
expansion bus. "Minimalist views prevailed", he writes, and adds that life
proved them right.

The 1986 article states two goals: use as few chips as possible, and keep
software compatibility with Микро-80. The first was met in full, the second in
part.

## 2. At a glance

| | Микро-80 | Радио-86РК |
|---|---|---|
| CPU | КР580ИК80А (i8080A) | same |
| Clock | crystal ÷ 8; software assumes 2 MHz | 16 MHz ÷ 9 = 1.78 MHz |
| CPU time lost to video | none | at least 26% **[derived]** |
| RAM | 2-4 KB static, up to 64 KB dynamic | 16 or 32 KB dynamic |
| Free for programs, maximum | 56 KB (0000-DFFF) | 29.5 KB (0000-75FF) |
| ROM | 2 KB at F800 | same |
| Video memory | separate 2 KB × 7 bits + 2 KB × 1 bit | 2340 bytes of main RAM |
| Visible text | 64 × 32 | 64 × 25 (78 × 30 in memory) |
| Video circuit | about 45 chips, fixed timing | i8275 + i8257, programmable |
| DRAM refresh | dedicated logic, hidden from the CPU | side effect of display DMA |
| I/O | separate port space (`IN`/`OUT`) | memory-mapped |
| Interrupts | request line brought to the bus | not used; INTE drives the sound |
| Tape | port 01, 1500 bit/s | keyboard 8255, about 1200 bit/s |
| Sound | none in the published design | 1 bit, from the CPU's INTE pin |
| Construction | 6-7 modules | one board plus keyboard |

## 3. The processor and its bus

The CPU is identical. What surrounds it is not.

**Микро-80** builds a full system bus. The clock generator is made of TTL gates
and a binary counter: the article allows a 4-20 MHz crystal for clock periods of
2 to 0.4 µs, which means division by 8. A К589ИР12 (i8212) latches the 8080
status byte, and gates turn it into four separate strobes: memory read, memory
write, port read, port write. К589АП16 and К589АП26 bus drivers provide up to
120 mA, because a bare 8080 output can drive a single TTL input. READY, HOLD and
the interrupt request all reach the bus.

The authors call this redundancy deliberate: it lets the builder add to the
machine later. The processor card alone may draw 1 A at +5 V.

**Радио-86РК** has no drivers and no status latch. The КР580ГФ24 (i8224) makes
the clock. The control bus is two wires, read and write, taken almost directly
from the CPU pins. The usual КР580ВК28 system controller was left out as
pointless with only two control signals, and the loading problem was solved by
choosing low-input-current chips.

Two consequences of the two-wire bus shape the rest of the machine:

- **There is no port space.** Without the status byte, nothing distinguishes a
  port cycle from a memory cycle, so every peripheral costs memory addresses.
- **`IN` and `OUT` still work, oddly.** The 8080 repeats the port number on both
  halves of the address bus, so `IN 81h` is a read of address 8181h.

The 1.78 MHz clock comes from the television. The dot clock must be 8 MHz, and
the i8224 always divides its crystal by 9. A 16 MHz crystal gives 16/2 = 8 MHz
for dots and 16/9 = 1.78 MHz for the CPU. The 11% loss saved an oscillator;
Микро-80 has one for the CPU and another for the display.

### A hidden detail: the Микро-80 address bus is inverted

The К589АП26 drivers invert. The magazine's schematic of the DRAM module draws
all sixteen address lines with an inversion bar, and the jumper table of the
memory card selects the *first* kilobyte with both decoder inputs at 1.

This explains a small mystery in the software. The keyboard 8255 sits at ports
04-07 in reverse order:

| Port | Register | Port | Register |
|---|---|---|---|
| 04 | control word | 06 | B |
| 05 | C | 07 | A |

With A0 and A1 wired straight from an inverted bus, register 3 appears at port 4
and register 0 at port 7 **[derived]**. MAME models the same order as `offset^3`
without giving a reason. The designers saved two inverters and let the software
absorb it.

## 4. Memory maps

```
        Микро-80 (64 KB DRAM fitted)             Радио-86РК (32 KB)

FFFF ┌──────────────────────────────┐   FFFF ┌──────────────────────────────┐
     │ Monitor ROM, 2 KB            │        │ read:  Monitor ROM (F800)    │
F800 ├──────────────────────────────┤        │ write: i8257 DMA registers   │
     │ RAM: Monitor variables,stack │   E000 ├──────────────────────────────┤
F000 ├──────────────────────────────┤        │ i8275 CRT: 2 registers       │
     │ Screen RAM, 2 K × 7 bits     │   C000 ├──────────────────────────────┤
E800 ├──────────────────────────────┤        │ i8255 no. 2: user port       │
     │ Cursor RAM, 2 K × 1 bit      │   A000 ├──────────────────────────────┤
E000 ├──────────────────────────────┤        │ i8255 no. 1: keyboard, tape  │
     │                              │   8000 ├──────────────────────────────┤
     │                              │        │ Screen, 78 × 30  (76D0-7FF3) │
     │ Program RAM                  │        │ Monitor vars, stack (7600)   │
     │ 56 KB without a break        │   7600 ├──────────────────────────────┤
     │                              │        │ Program RAM                  │
     │                              │        │ 29.5 KB                      │
0000 └──────────────────────────────┘   0000 └──────────────────────────────┘

I/O:  00 debug panel, 01 tape,           I/O:  none (aliases of memory)
      04-07 keyboard i8255
```

### Микро-80: system at the top, program below

Everything the system owns lies in the top 8 KB, so programs get one unbroken
block from 0000 to DFFF. Each card decodes its own address, set by jumpers in
steps of 4 KB and 1 KB.

A minimum machine had only the combined card: 2 KB of ROM at F800 and 2 KB of
RAM at F000. It worked without any memory at address zero. The Monitor did not
have to change when RAM was added, because its variables stayed at F750-F7FF.

Cards may overlap. A "block" signal (БЛК) lets the ROM/RAM card silence the
64 KB dynamic card beneath it.

### Радио-86РК: one decoder chip

Address decoding is mostly a single К555ИД7 (74LS138) on lines A13-A15, giving
eight blocks of 8 KB. Four go to RAM and four to peripherals. The i8275 has two
registers and occupies 8192 addresses, so they repeat 4096 times.

The top block holds two devices on one select line. The authors note why this is
safe: ROM is only ever read, and the DMA controller is only ever written.

The peripherals therefore take 24 KB of address space to hold about 20
registers, plus 8 KB for the 2 KB ROM. That is why 32 KB is the ceiling of the
basic design. The authors accepted it openly: the maximum memory "is naturally
less than 64 KB".

The screen and the Monitor's variables sit at the top of RAM. In a 16 KB machine
that is 3600-3FFF; in a 32 KB machine, 7600-7FFF. So the upgrade needed a
different ROM: the magazine printed a table of several dozen bytes to change,
nearly all of them from 36h to 76h.

### Starting at zero with ROM at F800

The 8080 starts at address 0000. Both machines use the same trick: a flip-flop
set by reset forces the ROM to answer, and its first instruction is a jump into
F800. They differ in how it is released.

- Микро-80 releases it when the ROM's own address is decoded.
- Радио-86РК releases it when A15 goes high: one wire.

## 5. Dynamic memory

Both use the К565РУ3 (4116, 16K × 1), which needs all 128 rows touched every
2 ms.

**Микро-80** gives this a circuit. The refresh logic watches the CPU's timing and
inserts a refresh whenever the 8080 is certain not to use memory. A counter
(two К155ИЕ5) supplies the row number, К155КП2 multiplexers switch between CPU
and refresh addresses, and a shift register times the strobes. It never slows
the CPU, which the authors stress as important for real-time work. The cost is
15 chips besides the memory, and a card that works only with this processor
card.

**Радио-86РК** has no refresh circuit. The display controller reads 78
consecutive bytes for each text row. The low seven address bits go to the DRAM
row inputs, so two text rows touch 156 consecutive addresses, more than the 128
required. Displaying a picture refreshes the memory.

The idea is elegant, and it makes memory depend on video:

- **Reset must be short.** Reset stops the DMA. The article limits the pulse to
  1-1.5 ms, after which the Monitor must restart the display before RAM fades.
- **Tape I/O needs a substitute.** See below.
- **The margin is thin.** One row period is 0.645 ms. By my calculation most
  rows are refreshed in well under 2 ms, but eight of the 128 wait about 2.4 ms
  across the frame boundary **[derived]**. The article says 2 ms is not exceeded.
  Real chips normally hold data far longer than their rating.

### `POP PSW` as a refresh circuit

Tape timing is done by counting CPU cycles, and DMA would steal them at
unpredictable moments. So the Monitor turns the display off for tape I/O, which
also turns off refresh. The solution is in the ROM at FC66:

```asm
        lxi  sp, 0        ; the real SP was saved earlier
loop:   pop  psw          ; reads 2 bytes, SP += 2  -> refresh
        dcr  b
        jnz  loop         ; 25 cycles per pass
```

The value popped is thrown away. The stack pointer sweeps through memory as a
refresh counter, two rows per pass, covering 128 rows in 64 passes: about 0.9 ms.
The delay loop had to burn time anyway. What Микро-80 does with counters and
multiplexers, the РК does here with a one-byte instruction.

It also explains two familiar behaviours: the screen goes blank while loading,
and programs using the byte-level tape calls are told to restart the display
afterwards.

## 6. Video

Both show 6 × 8 characters from a 1 KB К573РФ1 ROM, clocked at 8 MHz, with 10
scan lines per text row and 64 visible columns. The РК article says the
character ROM is the same as in Микро-80.

```
Микро-80                                  Радио-86РК

CPU ──► mux ──► screen RAM ─► font ─► TV  CPU ──► main RAM
         ▲      cursor RAM ─► invert               │ i8257 DMA
     TTL counters                                  ▼
                                               i8275 row buffers ─► font ─► TV
```

### Микро-80: a terminal in TTL

About ten counters and gates produce line, frame, column and row numbers. They
address the video RAM until the CPU writes to E000-EFFF; then the multiplexer
gives it to the CPU at once. The article calls this "unconditional priority".
The CPU never waits, and the picture takes the disturbance: while the CPU holds
the RAM, the display cannot fetch the right character **[derived]**.

**The cursor is a second memory plane.** A 2048 × 1 bit RAM holds one inversion
bit per character cell. The hardware does not limit it to a single cursor, so
any number of cells can be inverted.

There is an oddity in the Monitor. To mark the cell at `pos`, it writes 80h to
`pos + F801h`. For E800 that gives E001, not E000: the bit goes one cell to the
right of the character. MAME compensates with `x+1`. The likely cause is that
the character passes through the font ROM and shift register while the inversion
bit does not, so it takes effect one cell early **[derived]**.

**The CPU cannot read the screen.** The display card has no read path, to save
chips. Scrolling means reading a line and writing it higher up, so the Monitor
does not scroll: at the bottom it clears the screen and starts again at the top.
One exception: with 64 KB of DRAM fitted, writes to E000-EFFF also land in the
DRAM underneath, and reads return that copy [2].

### Радио-86РК: the picture is data

Two programmable chips replace that card. The i8275 holds two 80-byte row
buffers: one is displayed while the other is filled by DMA. The Monitor sets it
up with a reset command and five bytes, found in the ROM at FAD5:

| Byte | Meaning |
|---|---|
| 4D | 78 characters per row |
| 1D | 30 rows, vertical retrace of 1 row |
| 99 | 10 scan lines per row, underline on line 9 |
| 93 | blinking underline cursor, horizontal retrace of 8 characters |
| 27 | start; DMA bursts of 8 bytes, 7 character clocks apart |

This gives 64.5 µs per line, 310 lines and 50.01 Hz **[derived]**.

**Why 78 × 30 to show 64 × 25?** TV sets hide the edges of the picture. Микро-80
blanks them in hardware. The РК stores the margins as spaces in RAM, which costs
740 bytes and no chips. The first visible character is at 77C2h.

**The DMA chip is wired against its labels.** The i8257 normally uses four
strobes, and the РК has two. The article describes the fix: the chip's MEMW
output serves as the memory *read* signal, and its I/O read output as the
i8275's *write*. The ROM confirms the software half. It loads the count register
with 4923h, whose top bits select "DMA write", for a transfer that physically
reads memory **[derived]**.

**What programmability bought.** Programs can change the number of rows, the row
height and the screen address, and can read the screen, so it scrolls. The i8275
also has attributes (underline, inversion, blinking, two spare outputs) that the
original board left mostly unused. Later colour modifications relied on them.

**What it cost.** A frame moves 2340 bytes. At a minimum of 4 clocks each that is
9360 of 35 547 CPU clocks, or 26%. Bus handover adds a little more.

| | Nominal | Available to programs |
|---|---|---|
| Микро-80 | 2.00 MHz | 2.00 MHz |
| Радио-86РК | 1.78 MHz | at most 1.31 MHz |

The older machine is about 1.5 times faster while showing a picture
**[derived]**.

## 7. Keyboard, tape, sound

**Keyboard.** Both scan a matrix through an 8255, with software handling
debounce. Микро-80 reads 8 × 7 keys. Its modifier keys have hardware debounce
flip-flops, and РУС must be a latching switch. The РК reads 8 × 8, treats
modifiers as plain contacts, and makes РУС/ЛАТ a software toggle with an LED. It
adds function keys and auto-repeat.

The control words show the same economy. Микро-80 writes 8Bh, making all of port
C an input. The РК writes 8Ah, making its lower half an output, which provides
the tape output and the LED without another chip.

**Tape.** Both use the same two-phase coding, the same E6h sync byte and the same
inverted-signal detection, all in software. Микро-80 has a separate card: address
decoder, flip-flop, op-amp. The РК uses spare bits of the keyboard port plus an
op-amp.

The РК appends a checksum, which Микро-80 lacks. That makes compatibility
one-way: Микро-80 loads РК tapes, while the РК waits for a checksum that never
comes and ends with a question mark.

The published speeds are rounded. Counting cycles at the default constants
**[derived]**:

| Routine | Stated | Counted |
|---|---|---|
| Микро-80, test version in № 9 | 1500 | 1494 bit/s |
| Микро-80, Monitor listing | 1500 | 1405 bit/s |
| Радио-86РК, Monitor ROM | "about 1200" | 1116 bit/s |

The Микро-80 Monitor is slower than its own test routine because it fetches the
delay constant from RAM each half-bit.

**Sound.** The published Микро-80 has none. The РК uses INTE, the pin that
reports whether interrupts are enabled. With no interrupts in the machine, `EI`
and `DI` become "speaker high" and "speaker low".

## 8. Chip count

**Микро-80**, from the highest chip number in each article **[derived]**:

| Module | Chips |
|---|---|
| Processor | 16 |
| 2 KB ROM + 2 KB static RAM | 28 |
| Display | 46 |
| Keyboard interface | 3 |
| Tape | 5 |
| **Minimum working machine** | **98** |
| 64 KB dynamic RAM | 47 |
| **Full machine** | **145** |
| Debug panel (optional) | 39 |

Published totals vary: one source says 150-200 depending on options [2],
another says up to 120 [3].

**Радио-86РК**, 16 KB, complete [4]:

| Function | Chips |
|---|---|
| CPU, clock | КР580ИК80А, КР580ГФ24 |
| Video, DMA, address latch | КР580ВГ75, КР580ИК57, К589ИР12 |
| Parallel ports | 2 × КР580ИК55 |
| ROM | К573РФ5 (Monitor), К573РФ1 (font) |
| RAM | 8 × К565РУ3, 2 × К555КП11 |
| Logic | К155 ИЕ4, ЛИ1, ЛП5, ЛН1, ЛА3, ТМ2, ИР13, ИР1; К555ИД7 |
| Tape input | 1 op-amp |
| **Total** | **29** |

The upgrade to 32 KB is eight more RAM chips, which the authors suggest
soldering on top of the first eight.

The count hides a trade. Микро-80 needs many *common* chips. The РК needs a few
*rare* ones, and the ВГ75 was scarce enough that in 1987 the magazine published
a replacement board for it («Если нет КР580ВГ75»). That board has its own screen
RAM, counters and multiplexers. In other words, it is close to the Микро-80
display module, and it returned about 2.5 KB of RAM to the user.

## 9. Debugging as a design goal

Микро-80 came with a 39-chip front panel: address and data switches, LEDs,
single-cycle stepping, address stop, an oscilloscope trigger, and direct writes
to memory through HOLD. A builder could prove the processor card worked before
owning any memory. Without access to another computer or a programmed ROM, this
was the only way to start.

The РК is harder to debug by nature, because CPU, DMA, video and RAM all depend
on each other. Its method is a special test ROM, a small stepping circuit and an
ordinary oscilloscope. Reader feedback called that first method ineffective, and
the authors published a new one in 1988.

## 10. Software compatibility

The Микро-80 authors asked other designers to keep the same ROM entry points even
on different hardware. The РК did so, then extended the table:

| Address | Function | Микро-80 | РК |
|---|---|---|---|
| F803 | read key | yes | yes |
| F806 / F80C | tape byte in / out | yes | yes |
| F809 | print character | yes | yes |
| F812 | key pressed? | yes | yes |
| F815 / F818 | print hex / string | yes | yes |
| F81B-F833 | scan key, cursor, tape blocks, checksum, video, memory limit | no | yes |

Programs that use only these calls can move between the machines. Programs that
touch the hardware fail in instructive ways **[derived]**:

| Микро-80 code | Effect on the РК |
|---|---|
| Write to the screen at E800 | Overwrites DMA registers and disrupts the display |
| `OUT 01` (tape) | Writes a byte into RAM at 0101h |
| `OUT 07` (keyboard) | Writes a byte into RAM at 0707h |

The BASIC interpreter shows the boundary. The authors confirmed the Микро-80
version runs on the РК with a new memory limit, except for `CLS`, `PLOT`, `LINE`,
`CUR`, `OUT` and `INP`: the statements that reach the screen or ports directly.

Breakpoints moved too, from `RST 7` (address 0038h) to `RST 6` (0030h).

## 11. The decisions side by side

| Question | Микро-80 | Радио-86РК | What the РК gave up |
|---|---|---|---|
| Where is the screen? | own RAM | main RAM | 2.3 KB and 26% of CPU time |
| Who refreshes DRAM? | own circuit | display DMA | refresh whenever video stops |
| How are devices addressed? | ports | memory | half of the address space |
| How is the bus driven? | drivers, 4 strobes | CPU pins, 2 strobes | easy expansion |
| Where does the clock come from? | two oscillators | one | 11% of clock speed |
| Who makes picture margins? | gates | spaces in RAM | 740 bytes |
| How is it extended? | add a card | second 8255 | bus-level add-ons |

On paper Микро-80 is the better computer: faster, with nearly twice the program
memory, more text on screen, a real bus and interrupts. But few were built and
no factory made it.

The РК's designers treated the chip count as the main specification and paid for
it with things a hobbyist would not miss at first. Each saving leans on another:
memory-mapped I/O allows a two-wire bus, which removes the system controller;
display DMA removes both the video RAM and the refresh circuit. That is also why
the machine is hard to change. In Микро-80 you can replace a card. In the РК,
turn off the picture and the memory begins to fade.

## Where the sources disagree

- **Tape header byte order (Микро-80).** The article lists each address low byte
  first. The Monitor listing writes the *high* byte first. The listing is
  probably right: the РК also writes high first, and its authors say the formats
  differ only in the checksum.
- **Tape output register (Микро-80).** The article says F80C takes its byte in C.
  In the listing it is taken from A.
- **Line timing (Микро-80 display).** The printed intervals, 4 + 8 + 48 + 8, add
  up to 68 µs, but the line is given as 64 µs. The counter described makes 64.
- **Frame rate (Микро-80).** 32 rows × 10 lines × 64 µs is 20.48 ms, or 48.8 Hz.
  I found no stated figure to check this against.
- **Listing origin.** The Микро-80 listing used here is a transcription [5]. I
  have not compared it byte by byte with the printed hex dump.

## Sources

Magazine articles, transcribed at [emuverse.ru](https://emuverse.ru/wiki/Микро-80):

- Микро-80, «Радио» 1983: № 2 processor, № 3 memory, № 4 debug module,
  № 7-8 display, № 9 tape, № 10 dynamic RAM (with schematic), № 11-12 Monitor
- Радио-86РК, «Радио»: 1986 № 4-7 hardware and keyboard, № 8-9 software,
  № 12 corrections; 1987 № 5-6 ВГ75 replacement; 1988 № 7 debugging. Also at
  [articles.rk86.ru](https://articles.rk86.ru/)

Other:

1. С. Н. Попов, [История создания компьютеров «Микро-80», «Радио-86РК» и
   «Микроша»](https://zxbyte.org/history.htm)
2. [Микро-80 at zxbyte.org](https://zxbyte.org/micro80.htm), by a builder of a
   working replica
3. [Микро-80 at emuverse.ru](https://emuverse.ru/wiki/Микро-80)
4. РК chip types: [nedoPC forum list](http://www.nedopc.org/forum/viewtopic.php?f=93&t=8680),
   which matches the types named in the articles
5. [MonRK80.asm](https://emuverse.ru/wiki/Микро-80/Радио_1983-11,12/Программное_обеспечение_микро-ЭВМ/MonRK80.asm)
6. РК Monitor: `static/files/mon32.bin` and the commented source in
   [begoon/rk86-monitor](https://github.com/begoon/rk86-monitor)
7. MAME drivers
   [mikro80.cpp](https://github.com/mamedev/mame/blob/master/src/mame/ussr/mikro80.cpp) and
   [radio86.cpp](https://github.com/mamedev/mame/blob/master/src/mame/ussr/radio86.cpp)
