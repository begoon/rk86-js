# RK-86 Snapshot Format

Snapshots capture the complete emulator state as JSON.

## Top-Level Structure

```json
{
  "id": "rk86",
  "created": "2021-03-19T20:41:05.131Z",
  "format": "2",
  "emulator": "rk86.ru",
  "version": "2.0.33",
  "start": "0x0000",
  "end": "0xFFFF",
  "profile": { ... },
  "boot": { ... },
  "cpu": { ... },
  "keyboard": { ... },
  "screen": { ... },
  "memory": { ... }
}
```

| Field    | Description                                   |
|----------|-----------------------------------------------|
| id       | Always "rk86"                                 |
| created  | ISO timestamp                                 |
| format   | Format version (currently "2"; "1" = no `profile`) |
| emulator | Source emulator identifier                     |
| version  | Emulator version that created the snapshot    |
| start    | Memory range start (always "0x0000")          |
| end      | Memory range end (always "0xFFFF")            |
| profile  | Hardware profile (format "2"), see below       |

## Profile

Memory layout and peripheral base addresses the snapshot was taken on
(see `src/lib/core/rk86_profile.ts`). All addresses are hex strings.

```json
"profile": {
  "name": "RK86_CLASSIC",
  "ram_end": "0x7FFF",
  "rom_start": "0xE000",
  "boot_address": "0xF800",
  "keyboard_ppi_base": "0x8000",
  "crtc_base": "0xC000",
  "dma_base": "0xE000",
  "peripheral_window": "0x2000"
}
```

| Field             | Description                                        |
|-------------------|----------------------------------------------------|
| name              | Profile name; `RK86_CLASSIC` is the built-in one   |
| ram_end           | Last RAM address (RAM starts at 0x0000)            |
| rom_start         | First ROM address (ROM ends at 0xFFFF)             |
| boot_address      | Reset/boot address (monitor entry)                 |
| keyboard_ppi_base | Base of the keyboard i8255 window                  |
| crtc_base         | Base of the i8275 CRT controller window            |
| dma_base          | Base of the i8257 DMA controller window            |
| peripheral_window | Size of every peripheral window: 0x2000 (classic   |
|                   | 8 KB), 0x1000, 0x800, 0x400, 0x200 or 0x100; bases |
|                   | are aligned to it. Absent = 0x2000.                |

On restore the profile is applied to the machine before the memory image is
imported, so peripheral registers line up with the memory contents. A
format "1" snapshot (no `profile`) is treated as taken on `RK86_CLASSIC`.
An invalid `profile` is ignored with a log message and the current machine
profile is kept. Addresses may also be given as plain numbers.

## CPU

All Intel 8080 registers and flags.

```json
"cpu": {
  "a": "0x00",
  "sf": 0,
  "zf": 1,
  "hf": 0,
  "pf": 1,
  "cf": 0,
  "bc": "0x003E",
  "de": "0x7633",
  "hl": "0x7FE4",
  "sp": "0x76C7",
  "pc": "0xFE26",
  "iff": 0
}
```

| Field | Description                        |
|-------|------------------------------------|
| a     | Accumulator (hex string)           |
| sf    | Sign flag (0 or 1)                 |
| zf    | Zero flag (0 or 1)                 |
| hf    | Half-carry flag (0 or 1)           |
| pf    | Parity flag (0 or 1)               |
| cf    | Carry flag (0 or 1)                |
| bc    | BC register pair (hex string)      |
| de    | DE register pair (hex string)      |
| hl    | HL register pair (hex string)      |
| sp    | Stack pointer (hex string)         |
| pc    | Program counter (hex string)       |
| iff   | Interrupt enable flag (0 or 1)     |

## Keyboard

8-row keyboard matrix state and modifier keys.

```json
"keyboard": {
  "state": ["0xFF", "0xFF", "0xFF", "0xFF", "0xFF", "0xFF", "0xFF", "0xFF"],
  "modifiers": "0xFF"
}
```

| Field     | Description                                            |
|-----------|--------------------------------------------------------|
| state     | Array of 8 hex bytes, one per row (0=pressed, 1=up)    |
| modifiers | Modifier bitmask: bit5=SHIFT, bit6=CTRL, bit7=F10/RL     |

## Screen

Video display configuration and cursor state.

```json
"screen": {
  "scale_x": 1,
  "scale_y": 1,
  "width": 78,
  "height": 30,
  "cursor_state": 0,
  "cursor_x": 10,
  "cursor_y": 4,
  "video_memory_base": "0x76D0",
  "video_memory_size": "0x0924",
  "light_pen_x": 73,
  "light_pen_y": 30,
  "light_pen_active": 0,
  "dma_offset": 0
}
```

`dma_offset` — смещение в блоке канала 2 (`memory.video_memory_base`/
`video_memory_size`), с которого ПДП начинает кадр на экране: ПДП
работает непрерывно, и кадр начинается там, где остановился предыдущий.
Поле необязательно: без него — 0.

`display_off` — 1, если изображение ВГ75 выключено командой «сброс» или
«стоп». Поле есть только в этом случае: без него изображение включено.

## Memory

Video controller registers, peripheral state, and full 64KB RAM dump.

`dma_reload_base`/`dma_reload_size` — канал 3 ПДП: адрес и счётчик, из
которых канал 2 перезагружается при автозагрузке. Поля необязательны:
без них — значения канала 2.
`dma_mode` — регистр режима ПДП (E008h, десятичное число), без него —
`A4h` (164), как оставляет монитор.

```json
"memory": {
  "vg75_c001_00_cmd": 0,
  "video_screen_size_x_buf": 78,
  "video_screen_size_y_buf": 30,
  "vg75_c001_80_cmd": 0,
  "cursor_x_buf": 11,
  "cursor_y_buf": 5,
  "vg75_c001_60_cmd": 0,
  "ik57_e008_80_cmd": 0,
  "tape_8002_as_output": 0,
  "video_memory_base_buf": "0x76D0",
  "video_memory_size_buf": "0x0924",
  "video_memory_base": "0x76D0",
  "video_memory_size": "0x0924",
  "dma_reload_base": "0x76D0",
  "dma_reload_size": "0x0924",
  "dma_mode": 164,
  "video_screen_size_x": 78,
  "video_screen_size_y": 30,
  "video_screen_cursor_x": 11,
  "video_screen_cursor_y": 5,
  "last_access_address": "0x7FF3",
  "last_access_operation": "read",
  "memory": {
    ":0000": "31 FF 75 C3 00 16 00 00 7E E3 BE 23 E3 C2 9B 00",
    ":0010": "23 7E FE 3A D0 C3 8B 04 C5 E5 F5 4F C3 67 03 00",
    ...
  }
}
```

### RAM format

The `memory.memory` object stores 64KB as hex strings:

- Keys: address labels in `:XXXX` hex format
- Values: 16 bytes per line, space-separated hex

## Boot (keyboard injection)

Commands to inject after restoring the snapshot. Used to automate program loading.

```json
"boot": {
  "keyboard": [
    {
      "keys": ...,
      "duration": 100,
      "action": "press"
    }
  ]
}
```

| Field    | Description                                   |
|----------|-----------------------------------------------|
| keys     | Key sequence (see formats below)              |
| duration | Milliseconds between key events               |
| action   | "press", "down", "up", or "pause"             |

### Keys field formats

The `keys` field supports three formats:

**1. Array of key names** (preferred)

```json
"keys": ["KeyG", "Enter", "KeyN", "Space", "Digit1", "Digit0"]
```

Uses DOM KeyboardEvent code names: `KeyA`-`KeyZ`, `Digit0`-`Digit9`,
`Space`, `Enter`, `ShiftLeft`, `ControlLeft`, etc.

**2. Space-separated string of key names**

```json
"keys": "KeyG Enter KeyN Space Digit1 Digit0"
```

Automatically split and normalized to an array.

**3. Array of ASCII codes**

```json
"keys": [71, 13, 78, 32, 49, 48]
```

Numeric ASCII values, mapped back to key names via a lookup table.
71='G', 13=Enter, 78='N', 32=Space, 49='1', 48='0'.
