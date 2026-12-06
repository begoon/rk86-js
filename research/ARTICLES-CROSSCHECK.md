# Catalog vs magazine dumps (rk86-articles)

[rk86-articles](https://articles.rk86.ru/) builds binary files from the
hex dumps printed in «Радио» (1987–1996): 39 `.rkr` images from 25
articles. Each one was compared with every file of the catalog
(8-byte shingle containment, then a byte diff at the best alignment).

## Catalog files that are magazine programs

Each of these notes now links to its article.

| Catalog file | Article | Differences from the magazine dump |
|---|---|---|
| CONSTMAG.RKR | «О вводе данных с магнитной ленты», № 4 1987 | none. The note («непонятно, что программа делает») was replaced: it measures the tape speed and prints the write/read constants (G3000 during the leader). |
| BASICSERVICE.RKR | «Бейсик Сервис», № 1 1988 | none in either printed part (0490–04CF, 19EE–1CFF) |
| BASICSER.RKR | same | 1 byte (1C2C); a variant of BASICSERVICE |
| HEXEDIT2.RKR | «Программирование однократно программируемых ПЗУ», № 2 1988 | 3 bytes: 01B0, 01B1, 09CB — exactly the patch in PATCHES.md. The magazine's line checksums agree with the wrong bytes, so the bug was printed in the magazine. |
| ED-DSSM.RKR | «Дизассемблер», № 3 1988 | none |
| ED-DSSM2.RKR | same | 2 bytes, see [ED-DSSM-comparison.md](ED-DSSM-comparison.md) |
| BAS_MICR.PKI | «Бейсик МИКРОН», № 8 1988 | none |
| MICR_PRT.PKI | same | 1 byte (0005), plus the printer add-on after 2000 |
| DEBUG.PKI | «Отладчик», № 9 1988 | none |
| PMS.PKI | «Музыкальная система», № 10 1988 | 2 bytes, both magazine misprints fixed in the file: 020C `0E` (MVI C,1F before CALL F809; magazine `09`, DAD B) and 038F `0B` (CALL 0BC4; magazine CALL 08C4, the middle of another routine). The magazine's line checksums include the misprints. |
| MUZ_SYST.RKR | same | 34 bytes, see [MUSIC-comparison.md](MUSIC-comparison.md) |
| MORSE16.RKR | «Принимаем морзянку», № 4 1990 | the 16K edits the article gives (02B9, 02BB, 02D1), input moved from the УС key contact (LDA 8002 / ANI 40) to bit 0 of port A of a second ВВ55 (LDA A000 / ANI 01) with an init routine at 02D3 reached from 0000; the rest are scan errors in the magazine dump |
| BEST.RK | «Экранный генератор BEST», № 9 1990 | 5 bytes, all scan errors in the magazine dump |
| BASICPOISK.RK | «Программа БЕЙСИК-ПОИСК», № 3 1991 | none (table 1) |
| EDITSORT.PKI | «Сортировка», № 3 1991 | contains another version of SORT UT (165 + 126 bytes differ in the two parts) |
| BASIC_RK.RKR | «Программа "Морзе-тренажер"», № 10 1987 | the Morse subroutine, which is built into the BASIC interpreter, sits at 19F0–1AB5 of the file (2 bytes differ): the interpreter was saved with it |

Also: rk_font.bin shares 59% with table 3 of «Новый знакогенератор»
(№ 7 1991), which is a modified standard font.

## Added to the catalog

| File | Article | Source |
|---|---|---|
| RENUM.RKR (6000–64AF) | «Программа обработки текстов на Бейсике», № 4 1988 | the magazine dump as restored in rk86-articles; all stated checksums match. Set up for BASIC80.RKR (text at 1B01, end marker in 0245). |
| ASM_MS.RKR (0000–0ADF) | «Ассемблер: новые возможности», № 5 1993 | the magazine dump with three bytes restored (below); all stated checksums match, total A001 |

## Fixes sent back to rk86-articles

`data/restored.json` there got three new entries:

- **Принимаем морзянку.** 35 bytes lost in the scan (mostly the digit
  D: CD read as C0, 2D as 20, 0D as 00) are taken from MORSE16.RKR. Its
  own changes (0000–0002, 02B9, 02BB, 02C4–02C7, 02D1, the tail
  02D3–02DF) are not taken. All four checksums of table 2 match:
  7052, 5E77, E775, 633E.
- **BEST, table 1.** 5 bytes from BEST.RK (6270, 6362, 6461, 6485,
  664C). The block 6200–62FF sums to 8F28; the article's 6F28 is a
  misread 8, and with 8F28 the total CBD5 matches.
- **М&S assembler, table 3.** Three lines had line checksums that more
  than one single-digit change would satisfy:
  - 0154 `4F` (MOV C,A): the code here is the МИКРОН assembler's, and
    ASM_ED.RKR / EDMASM.PKI have `4F`; C is the loop counter of the
    mnemonic search.
  - 0458 `B9` (CMP C): also as in the МИКРОН assembler.
  - 0A71 `4D` (MOV C,L): `MOV B,H / MOV C,L` copies HL to BC, which
    the code later copies back (0A7C, 0A86).

  With these, the line, block and total checksums all match.

## Not added

These dumps need hardware the emulator does not have, or are too
damaged:

- the speech synthesizer (microphone on the tape input);
- the transistor tester;
- the RS-232 terminal;
- the ROM disk;
- the МС7007 keyboard;
- the floppy controller;
- the ROM programmer;
- «Ралли/Трек» (two home-made game pads; the catalog's RALLI.RK is a
  different program);
- the windows in BASIC (needs the window driver, printed only as an
  assembler listing);
- «Феникс» PCB drawing (damaged dumps, needs a modified character
  ROM);
- the МИКРОН modifier (adjusts the 16K МИКРОН to the memory size).
