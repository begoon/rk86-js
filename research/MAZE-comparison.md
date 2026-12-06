# Игра Maze, версия 1.05: MAZE.GAM vs LOMAZE.RK

Two catalog entries of «Maze» 1.05 (SC80, Москва, ФМШ-542, 03.01.88):

| File      | Range     | Checksum | E6 marker |
|-----------|-----------|----------|-----------|
| MAZE.GAM  | 0000–1EFF | A68D     | yes       |
| LOMAZE.RK | 0000–1EFF | CBA9     | no        |

**Outcome:** MAZE.GAM is kept, LOMAZE.RK was removed. MAZE.GAM is the
Радио-86РК original; LOMAZE.RK is a port to Партнёр-01.01 with two
corrupted spots. Its catalog note already said «Игра глючит, лучше
использовать MAZE.GAM». No bytes were changed.

## Differences

31 bytes differ.

### Hardware addresses (27 bytes)

| Where | MAZE.GAM | LOMAZE.RK |
|-------|----------|-----------|
| 0001, 0004 (VG75) | `STA C000` | `STA D800` |
| 029B–0CE2, 12 places (keyboard ВВ55 ports A/B) | `8000` / `8001` | `D900` / `D901` |
| 0013 (screen clear: 25 rows × 64 columns, stride 78) | `LXI H,77C2` | `LXI H,77BD` |
| 0CDE (byte before the routine at 0CDF) | `80` | `D9` |

VG75 at D800 and the keyboard ВВ55 at D900 are the same addresses as in
SPYSDEM.RK (see SPYSDEM-comparison.md), which match the Партнёр-01.01
memory map as far as I remember it. The 0CDE byte was evidently changed
by the same search-and-replace of `80` → `D9`.

### Partner screen origin

The same file clears the screen from 77BD instead of 77C2. PACMAN.RK,
PITON.RK and KLAD.RK had exactly this −5 shift in their screen
addresses (see PACMAN-FIX.md, PITON-comparison.md, KLAD-comparison.md),
so the shift is most likely Партнёр's screen origin rather than damage,
and those files were Партнёр copies. This is an inference from the
files; the repo has no document on Партнёр's screen layout.

### Corruption (4 bytes)

| Address | MAZE.GAM | LOMAZE.RK | What it is |
|---------|----------|-----------|------------|
| 0CF7 | `JZ 0CF4` | `JZ 08F4` | last wait of the routine at 0CDF; one bit flipped (`0C` → `08`), so it jumps into unrelated code |
| 1552–1553 | `11 11` | `33 33` | maze data, which is otherwise made only of 0/1 nibbles (`11`, `10`, `01`) |

## On Радио-86РК

The whole C000–DFFF window selects the VG75, so in LOMAZE.RK the
keyboard reads of D901 return the VG75 status register:

- the «PRESS SPACE KEY» wait at 029E (`ANI 80 / JNZ`) falls through at
  once, so the title has no «PRESS SPACE KEY» line and the game starts
  by itself;
- the routine at 0CDF, which waits on bit 2 of port B, watches the VG75
  status instead.

Together with the two corrupted spots this leaves the mazes empty (the
catalog screenshot of LOMAZE.RK), while MAZE.GAM draws them. Which of
the three causes the empty mazes was not traced.

## Verification

Byte comparison and side-by-side disassembly of every differing
region. Both files reach the title in the headless terminal; the game
screens were compared from the catalog screenshots.
