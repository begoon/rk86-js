# Редактор и дизассемблер Микрон: ED-DSSM.RKR vs ED-DSSM2.RKR

Two catalog entries of the same program:

| File         | Range     | Checksum | E6 marker |
|--------------|-----------|----------|-----------|
| ED-DSSM.RKR  | 0000–0FFF | 5422     | no        |
| ED-DSSM2.RKR | 0000–0FFF | 2EFD     | no        |

**Outcome:** both are kept. ED-DSSM.RKR is the original; ED-DSSM2.RKR
is the same program with two edits in the editor, which look deliberate.
ED-DSSM2.RKR's catalog description now names them. No bytes were
changed.

## Why both are kept

ED-DSSM2.RKR is a variant, not a duplicate. Files removed from the
catalog were either the same program with no difference that matters
(DISMIC.PKI has the same program bytes as ED-DSSM2.RKR; CHESS_X.GAM
differs from CHESS.GAM only in saved game state) or broken copies
(PROGR1.RKR, MUSIC.RKR). ED-DSSM2.RKR is neither:

- **The code differs, and the user can notice it.** One edit prevents
  a memory wipe, the other changes how loading from tape by name works.
- **It does not look like damage.** `F2` → `ED` at 06F6 is not a bit
  flip and points to an existing routine entry. The edit at 045E is one
  bit, but it makes sense as a fix.
- **Neither file replaces the other.** ED-DSSM.RKR is the authors'
  program and matches the magazine listing, but has the memory-wipe bug.
  ED-DSSM2.RKR fixes that bug and makes loading from tape worse.
- **It is the only copy of this variant left** since DISMIC.PKI was
  removed (see [DUPLICATES-CHECK.md](DUPLICATES-CHECK.md)).

Two nearly identical entries can confuse people, so the description of
ED-DSSM2.RKR explains the difference. ED-DSSM.RKR is the better default.

## Relation to the other Микрон files

- The editor (0000–07FF) of ED-DSSM.RKR is byte-for-byte the same as
  the editor in EDMASM.PKI.
- The disassembler (0800–0FFF) of ED-DSSM.RKR matches DISASM.RK except
  for one byte: at 0803 DISASM.RK has `LXI D,3000` instead of
  `LXI D,2100` (byte 0805 `30` vs `21`), so it expects the text at 3000,
  like ASM-ED.RK.

## The two differences

| Address | ED-DSSM.RKR (= EDMASM.PKI) | ED-DSSM2.RKR |
|---------|----------------------------|--------------|
| 045E    | `CPI 0F / JP 03D3`         | `CPI 0F / JNC 03D3` |
| 06F5    | `JNZ 06F2`                 | `JNZ 06ED`   |

### 045E: fragment-size check

Before copying a marked fragment into the buffer at 10FE, the editor
computes its size (end − start) into BC and compares the high byte with
0F. At 03D3 it prints «МАЛО ОЗУ» (string at 0786).

- `JP` (original) is a signed comparison: a "negative" size, for example
  when the marks are in the wrong order, is not caught.
- `JNC` is unsigned: that case also gives «МАЛО ОЗУ».

The two only behave differently for sizes of 8F00 and above. The
simplest way to get there is АР2 S with nothing selected: the zero
length is stored as FFFF. The original accepts it, and the next АР2 E
copies over all of memory and destroys the program. ED-DSSM2 prints
«МАЛО ОЗУ» instead. So the edit fixes a real bug, although it is only a
one-bit difference (`F2` → `D2`).

### 06F5: loading text from tape

```
068B  read a tape header: four E6 bytes (06DA), the name up to 00,
      print «ИМЯ:» and the name, then compare it with the requested
      name at 1000 (empty or «.» matches anything); Z = match
06ED  MVI A,08 / JMP F806    ; read one byte from tape and return
06F2  CALL 068B
06F5  JNZ 06F2               ; ED-DSSM2: JNZ 06ED
06F8  CALL 06CF              ; read the block
```

- Original: on a name mismatch it reads the next header and keeps
  searching the tape for the requested file, as tape loaders normally do.
- ED-DSSM2: on a mismatch it jumps to 06ED, reads one byte and returns,
  so loading gives up after the first file with a different name.

`F2` → `ED` is not a bit flip, and 06ED is an existing routine entry, so
this looks like a deliberate edit, perhaps so that it does not wait
forever when the file is not on the tape.

## Why the screenshots look the same

Neither change affects the start screen («DIS.*МИКРОН*»,
«КОНЕЦ ТЕКСТА: 2101Н»). They only matter in the two cases above.

## How this was checked

The tests in [rk86-disasm-micron](https://github.com/begoon/rk86-disasm-micron)
run both files on an emulated 8080 with the Monitor calls replaced:

- АР2 S with nothing selected, then АР2 E: ED-DSSM overwrites memory
  from address 0, ED-DSSM2 prints «МАЛО ОЗУ».
- A tape with files ONE and TWO, loading TWO by name: ED-DSSM finds it,
  ED-DSSM2 stops with «ОШИБКА» at ONE.

Marks in the wrong order were not tested; that case is from the code.
Nothing was checked on a real Радио-86РК.
