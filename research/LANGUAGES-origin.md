# Origin of the BASIC, C and Pascal in the catalog

**Outcome:** all 14 BASICs are one program, derived from Altair 8K BASIC
3.2 (Microsoft/MITS) or something very close to it. BEST-C is a Small-C derivative, itself
compiled from C. PASCAL-МФТИ is a hand-written assembly compiler with no
relation found to the others, apart from the «Микрон» editor in front.

Method: from every offset decode 8 instructions, mask the 16-bit
operands, and look for the same sequence in the reference. Unrelated
programs (EDMASM, PASCAL, C) score 0.0-0.1% against Microsoft BASIC.
References: 8K BASIC 3.2 and 4.0 tapes from altairclone.com.

## BASIC: evidence for Altair 8K BASIC 3.2

| What | Altair 8K 3.2 | BASIC80.RKR |
|------|---------------|-------------|
| Shared code | | 75% of the file, 90% of 0279-1721 (4.0: 66% / 82%) |
| Reverse | 76% of its bytes are found in BASIC80 | |
| Keyword table | 0088, 70 words | 0088, 70 words |
| End of keyword | bit 7 on the last letter (4.0: on the first) | same |
| RST handlers 0008-0042 | | same code, a few operands differ |
| Error table | 18 two-letter codes | 18 entries, «01»-«18» |
| Address drift | | 0 at the start, growing to -82 at 14C9 |

- Token slots that differ: END→CLS, LET→CUR, NULL→PLOT, WAIT→LINE,
  CLOAD/CSAVE→MLOAD/MSAVE; DEF POKE PRINT → POKE PRINT DEF; FN and SPC(
  swapped. `LET A=5:PRINT A` prints 0: LET is no longer a keyword.
- Error numbers follow Microsoft's order: 01 NF, 03 RG, 06 OV, 08 US,
  11 /0, 13 TM (checked by running). Микрон translates the same list:
  «сложно» = ST (formula too complex), «нельзя» = CN (can't continue).
- The reordered tokens may mean an intermediate version. Not found.
- No source consulted says how the code reached Микро-80. Радио 1/1987 says the
  interpreter was "разработанный для «Микро-80»".

## Family

| File | Shared with 3.2 | Closest relative | What it adds |
|------|-----|------------------|--------------|
| BASIC80 | 75% | Altair 3.2 | CLS, CUR, PLOT, LINE, RK tape |
| BASIC_RK | 73% | BASIC80 | Morse routine |
| BS_SVVI | 73% | BASIC80, 145 bytes | banner, tail |
| BASICSERVICE, BASICSER | 67% | BASIC80, 176 bytes + 768 | EDIT, AUTO |
| BASMIC | 77% | BASIC80, 583 bytes | Микроша port |
| BASICPSF, BS_PSF | 46%, 74% | BASMIC | EDIT, SOUND, KEY; PSF embeds its manual |
| BS_M_OLD, BASIC_BF, BASICPC, BASIC_OK | 57% | BASIC80, patched in place + 1A00-1FFF | 85 keywords, Russian errors, editor |
| BAS_MICR, MICR_PRT | 54%, 52% | old Микрон, code moved | 92 keywords: ASN ACS LG PI ADDR LPRINT LLIST |

In BAS_MICR 3249 of 8192 bytes match neither BASIC80 nor Altair 3.2
(upper bound for new material: includes tables, texts and small edits).

Seconds at 1.78 MHz, CPU ticks only, no DMA slowdown:

| Test | BASIC80 | old Микрон | Микрон 1988 |
|------|---------|------------|-------------|
| FOR/NEXT x3000 | 5.58 | 5.57 | 5.64 |
| A=A+I*2/3 x1000 | 13.74 | 15.19 | 14.86 |
| SIN*LOG x200 | 10.83 | 12.93 | 11.69 |

Results are identical: Микрон wins on features, not on speed or
precision.

## C.PKI: Saratov BEST-C (Коваленко, 1989)

- Language and messages are Ron Cain's Small-C (1980): char/int, if,
  else, while, break, continue, return, #asm, #define; the errors
  translate his («слишком много циклов» = too many active whiles,
  «активных циклов нет» = no active whiles).
- 0000-0FFF is the Микрон editor and assembler; output is assembly text
  with a CC1-CC16 runtime.
- 1000-3BFF is compiled C: 258 `LXI H,n / DAD SP`, 107 loads of a stack
  argument, cleanup pops after calls. Hand-written programs here have
  0-5 of the former.
- It is not its own plain output: its `MOV A,M / INX H / MOV H,M / MOV L,A`
  template occurs 0 times in it, and there are tail jumps and conditional
  returns. So: another compiler, or hand optimisation. Not determined.
- The installer and runtime at 3E4A-47FF look hand-written.

## PASCAL.PKI: PASCAL-МФТИ V01 (Глущенко)

- 0000-07FF is the Микрон editor; the compiler is the rest, about 14 KB.
- Hand-written assembly: 76 calls of 09B8 with the expected token inline
  after the CALL (`CALL 09B8 / DB 'BEGIN',0`), reading the return address
  from the stack. No stack-frame code.
- Recursive descent, emits 8080 code by copying fragments of itself
  (0C9B + start, end). Has RECORD, ARRAY, pointers, REAL.
- 0.1% in common with Microsoft BASIC, so REAL is not borrowed from it.
- Whether it was ported from another machine is unknown.

## Reproducing the numbers

Scripts are in `research/languages-origin/`. The Altair tapes are not in
the repository: take `8K BASIC Ver 3-2.tap` and `8K BASIC Ver 4-0.tap`
from https://altairclone.com/downloads/basic/ ("Paper Tape and Cassette").

```bash
cd research/languages-origin
python3 compare.py 8k32.tap 8k40.tap   # shared code, dispatch tables
python3 keywords.py 8k32.tap           # keyword matrix
bun bench.ts                           # error messages and speed
```

The forum post made from this note is `docs/LANGUAGES-origin.bbcode` in the
[nedopc.org](https://github.com/begoon/nedopc.org) repository.
