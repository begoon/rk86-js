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

The two only behave differently for sizes of 8F00 and above. This is
arguably a small fix. It is also a one-bit difference (`F2` → `D2`).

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

Neither case was tested in the emulator (both need marking a fragment or
loading text from tape); the analysis is from the code.
