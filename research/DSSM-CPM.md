# DSSM-CPM.RKR: why it hung, and CPM.RKR

DSSM-CPM.RKR (0000–171F) is RESOURCE by Ward Christensen («AS OF
01/08/80»), a CP/M disassembler. The catalog note said «Не удалось
заставить работать, может неверный адрес загрузки».

## Cause

The file is a CP/M program saved from 0000, so 0000–00FF is CP/M's page
zero:

```
0000 JMP 750E   ; warm boot
0005 JMP 7300   ; BDOS entry (CALL 0005)
0100 CALL 0142  ; the program; text «RESOURCE BY WARD CHRISTENSEN» follows
```

The catalog started it at 0000 → `JMP 750E` into empty memory → hang.
Started at 0100 on its own it hangs at the first `CALL 0005`.

## CPM.RKR is the missing half

CPM.RKR (7300–75A5, note was «Что-то, но не OS CP/M») is a minimal CP/M
layer, exactly at the addresses DSSM-CPM.RKR jumps to:

- 7300: BDOS dispatcher, `MOV A,C / CPI 10 / JNC 7495`, then a jump
  table for console functions 0–15 (done through the Monitor); 7495
  prints «программа полезла к функции …» for function 16 and up;
- 750B/750E: cold and warm boot; 750E prints «горячий старт» and jumps
  to F86C (Monitor).

There are no file functions, so RESOURCE's file commands cannot work.

## Check

Headless: CPM.RKR loaded, then DSSM-CPM.RKR, `G100` → «RESOURCE BY WARD
CHRISTENSEN», «(AS OF 01/08/80)», «MEMORY OPEN TO 72FF», prompt `*`;
`L100` lists `0100 CALL 0142H`, `0103 MOV D,D`, … Same in the browser
from the snapshot.

## Changes

- DSSM-CPM.RKR starts at 0100: `rk86_file_parser.ts` (the emulator's
  G-command) and `build_catalog.ts` (catalog page), like PVO.GAM.
- New `resource-cpm.json`: emulator snapshot with both files loaded and
  RESOURCE at its `*` prompt, so one «Запустить» works.
- Notes for DSSM-CPM.RKR (title spelling Christersen → Christensen) and
  CPM.RKR rewritten; the three files form one catalog group.
