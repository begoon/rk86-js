# Игра Volcano: RESCUE.GAM vs VOLCANO.RKR

Two catalog entries of «Игра Volcano, версия 1.0» (СКБ DESIGN, BONY,
1987):

| File        | Range     | Checksum | E6 marker |
|-------------|-----------|----------|-----------|
| RESCUE.GAM  | 0100–0FFF | 16F2     | yes       |
| VOLCANO.RKR | 0000–0FF0 | 7B94     | no        |

**Outcome:** both are kept and nothing was changed. The code is
identical; VOLCANO.RKR is the same game with the key names translated
to Радио-86РК key labels.

## Layout

VOLCANO.RKR loads at 0000 with an empty first page (zeros that execute
through into 0100) and stops 15 bytes earlier than RESCUE.GAM. In the
shared range 0100–0FF0, 268 bytes differ, in two groups.

## 1. Key-name table (03F1–0474)

The game prints these names in the key-programming menu (K) and in the
help text, looked up by key code. VOLCANO.RKR replaced the English
names:

| Code | RESCUE.GAM | VOLCANO.RKR |
|------|------------|-------------|
| 7F   | DELETE     | ЗБ          |
| 08   | LEFT       | <--         |
| 0A   | LINE FEED  | ПС          |
| 0C   | HOME       | HOME (not translated) |
| 0D   | RETURN     | ВК          |
| 18   | RIGHT      | -->         |
| 19   | UP         | ^           |
| 1A   | DOWN       | ВНИЗ        |
| 1B   | ESCAPE     | АР2         |
| 20   | SPACE      | ПРОБЛ       |

Each new name is padded with spaces to the length of the old one, so
no string moved and no pointer in the code changed. That is why the
rest of the program is byte-for-byte the same. On screen the help
reads «ВЛЕВО – LEFT» in RESCUE.GAM and «ВЛЕВО – <--» in VOLCANO.RKR.

«HOME» (the ↖ key, string at 0425) was left in English. It could be
replaced by «↖» or «СТР» in the same 4 bytes, but this was not done.

## 2. Work area (0F20–0FFF)

- 0F00–0F1F (variables, including the programmed keys at 0F14–0F18:
  08/18/19/1A) are the same in both files.
- The best-rescuers table («ЛУЧШИЕ СПАСАТЕЛИ») starts at 0F19. It is
  empty in both: the first entry begins with `FF`, which the code
  treats as the end of the table.
- 0F20–0FFF holds whatever was in memory when each file was saved:
  RESCUE.GAM has fragments of some other program, VOLCANO.RKR a
  repeating `00 1F 00 39` pattern. The game writes there only when a
  record is set and never reads the leftover bytes.

## Verification

Comparison of the two images and disassembly of the code that uses
the key-name table. The games were not played in the emulator: the
code is identical, and the catalog screenshots show both reaching the
menu and the game screen.
