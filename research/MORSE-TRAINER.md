# Морзе-тренажёр: snapshot from the magazine listing

«Программа "Морзе-тренажер"», Г. Иванов, «Радио» № 10, 1987
([articles.rk86.ru](https://articles.rk86.ru/a/1987-10-programma-morze-trenazher/)).

The trainer has two parts:

- a Morse sound subroutine in machine code (table 2, 19EE–1ABF);
- the program itself, in BASIC (table 3).

The subroutine sits past the end of BASIC РК. The article advises
saving the interpreter together with it, and BASIC_RK.RKR is such a
tape: 19F0–1AB5 of it is the subroutine, with 2 bytes differing from
the magazine. The speed cell 19EE holds 100 = `INT(6000/60)`, the
program's default, so the file was saved after the trainer had run.
The BASIC part was not in the catalog.

## How the snapshot was made

**Source.** The listing below is table 3 of the article, proofread
(see the fixes).

**Tokenizing.** The text was tokenized for BASIC РК by a script: the
keyword table from BASIC_RK.RKR, token = 80h + index (PRINT 95, IF 8A,
THEN A1, checked against lines typed into the emulator). As in the
interpreter:

- spaces are kept;
- text after REM and inside quotes is copied as is;
- Cyrillic is KOI-7, 60–7E.

**Memory layout.** Lines start at 1B01 (link, line number, tokens, 00)
and end with 00 00 at 2AE3–2AE4. The pointers 0245, 0247 and 0249
(start of variables, of arrays, end of arrays) are set to 2AE5.
BASIC_RK's own cold start leaves these pointers as they were when the
file was saved: 2B1B. A program ending there would be 4122 bytes; the
proofread listing gives 4068, so the program in memory then was
practically the same.

**Run.** In the emulator: BASIC_RK.RKR started with G0, the program
written into memory, `RUN` typed. The snapshot was taken at the main
menu.

Checked in the emulator:

- the menu;
- 1, the Morse test, which sends characters 44–127 through the
  Monitor's beep routine (FD27);
- 4 → 1, digit groups (about 30 seconds of BASIC work);
- 5, which prints them as eight lines of five groups.

## Fixes to the scanned listing

- **Cyrillic lookalikes in keywords and names.** «ТАВ»/«ТАБ» → TAB,
  «ОN С» → ON C, «INPUT С» → INPUT C, «КТ$» → KT$, «RЕM» → REM,
  «703О» → 7030, «83ОО» → 8500.
- **Punctuation.**
  - `TAB<20)` → `TAB(20)`;
  - `TAB(16)1"…` → `TAB(16);"…`, also in 5120, 8020 and 8030;
  - `USR(6640); RETURN` → `: RETURN`;
  - `PRINT;` → `PRINT:` (8040);
  - `KT$;` → `KT$:` (8500);
  - `PRINT TAB(13); INPUT` → `PRINT TAB(13);: INPUT`.
- **Broken string and variable names.**
  - `MS*` and `MS"` → `MS$`;
  - `D"` → `D$` (in the REM of 4000);
  - `INT(LS)/30)` → `INT(LS/30)`.
- **Missing or wrong quotes and closing characters.** 2120, 2130,
  5010, 5130 and 7020; `'^'` and `:` in 2120.
- **The second line 6030** (`PRINT TAB(14);MID$…`) is 6050: the
  numbers run 6040, 6060.
- **Strings.**
  - `NT$="1234567690"` → `"1234567890"`;
  - KT$ gets the full alphabet that KOI-7 has
    («АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЬЫЭЮЯ»; the scan had
    «АЕВГДЕЖЭИЙ…ХИЧШШ…»);
  - «НАЖНИТЕ … КЛАВИИУ» → «НАЖМИТЕ … КЛАВИШУ»;
  - Latin letters in Russian words → Cyrillic («OCHOBHOE», «HAБOP»,
    «РАСПЕЧАТКA», «ЦИФPЫ»);
  - `;` → `:` after «ТЕКСТ», «ПЕРЕДАЧИ».
- **Line 200, `POKE 6638,10` → `POKE 6638,100`.** Line 8060 sets the
  speed cell to `INT(6000/SP)`, which is 100 for the `SP=60` of the
  same line. BASIC_RK.RKR holds 100 there too. With 10, the trainer
  would send ten times faster than the 60 it shows until the speed is
  set from the menu.

## The listing

```
10 REM *******************************************************
11 REM * ПРОГРАММА   * МОРЗЕ   ТРЕНАЖЕР*                     *
12 REM * РАЗРАБОТКА RA3AU                       Г.Н.ИВАНОВ   *
13 REM * СОСТАВЛЯЕТ С ПОМОЩЬЮ ДАТЧИКА ПСЕВДОСЛУЧАЙНЫХ ЧИСЕЛ  *
14 REM * ТРЕНИРОВОЧНЫЕ ТЕКСТЫ И ВОСПРОИЗВОДИТ КОДОМ МОРЗЕ.   *
20 REM *******************************************************
100 CLEAR 1000
150 NT$="1234567890"
160 LT$="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
170 KT$="АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЬЫЭЮЯ"
200 SP=60: POKE 6638,100
220 MS$=NT$+LT$+KT$
500 REM                  ДИСПЕТЧЕР МЕНЮ
510 GOSUB 2000: PRINT TAB(20);"ОСНОВНОЕ МЕНЮ:": PRINT
520 PRINT TAB(10);"1=ТЕСТ ДАТЧИКА КОДА МОРЗЕ"
530 PRINT TAB(10);"2=НЕПОСРЕДСТВЕННАЯ ПЕРЕДАЧА С КЛАВИАТУРЫ"
540 PRINT TAB(10);"3=ВВОД ТРЕНИРОВОЧНОГО ТЕКСТА"
550 PRINT TAB(10);"4=НАБОР ЗНАКОВ, ГЕНЕРАЦИЯ ТЕКСТА ИЗ ГРУПП"
560 PRINT TAB(10);"5=РАСПЕЧАТКА ТРЕНИРОВОЧНОГО ТЕКСТА"
570 PRINT TAB(10);"6=ПЕРЕДАЧА ВИДИМОГО НА ЭКРАНЕ ТЕКСТА"
580 PRINT TAB(10);"7=ПЕРЕДАЧА НЕВИДИМОГО НА ЭКРАНЕ ТЕКСТА"
590 PRINT TAB(10);"8=НАЗНАЧЕНИЕ СКОРОСТИ ПЕРЕДАЧИ"
800 PRINT: PRINT TAB(5);: INPUT C
810 ON C GOSUB 5000,5100,8700,3000,6000,5300,5500,8000
820 GOTO 510
1000 REM ********** ПОДПРОГРАММЫ *****************
2000 REM * ОЧИСТКА ЭКРАНА И ВЫВОД ЗАСТАВКИ
2010 CLS: CUR 12,24
2020 PRINT "* МОРЗЕ - ТРЕНАЖЕР*": PRINT
2030 PRINT TAB(16);"СКОРОСТЬ ";SP;" ЗНАКОВ/МИН"
2040 PRINT: RETURN
2100 REM * ОПИСАНИЕ СПЕЦИАЛЬНЫХ ЗНАКОВ
2110 PRINT: PRINT TAB(20);"СПЕЦИАЛЬНЫЕ ЗНАКИ:"
2120 PRINT "AR: '<'   AS: '>'   BK: '@'   KN: ';'   OK: '^'"
2130 PRINT "SK: '='    !: '\'   РАЗДЕЛ: '-'   ЗАБОЙ: '(ЗБ)'"
2140 PRINT: RETURN
3000 REM * НАЗНАЧЕНИЕ НАБОРА ЗНАКОВ, ГЕНЕРАЦИЯ ТЕКСТА
3010 GOSUB 2000: PRINT TAB(20);"НАБОРЫ ЗНАКОВ:": PRINT
3020 PRINT TAB(15);"1=ЦИФРЫ"
3030 PRINT TAB(15);"2=БУКВЫ - ЛАТИНСКИЕ"
3040 PRINT TAB(15);"3=БУКВЫ - КИРИЛЛИЦА"
3050 PRINT TAB(15);"4=ЦИФРЫ И БУКВЫ - ЛАТИНСКИЕ"
3060 PRINT TAB(15);"5=ЦИФРЫ И БУКВЫ - КИРИЛЛИЦА"
3070 PRINT TAB(15);"6=ОРИГИНАЛЬНЫЙ НАБОР ЗНАКОВ"
3100 PRINT: PRINT TAB(13);: INPUT C
3110 ON C GOSUB 8100,8200,8300,8400,8500,8600
3120 IF C>0 AND C<7 THEN GOSUB 7000: GOTO 3140
3130 GOTO 3010
3140 RETURN
4000 REM * ПЕРЕДАЧА КОДА МОРЗЕ СИМВОЛА D$
4010 POKE 6639,ASC(D$): D=USR(6640): RETURN
5000 REM * ТЕСТ ДАТЧИКА КОДА МОРЗЕ
5010 GOSUB 2000: PRINT TAB(16);"ТЕСТ ДАТЧИКА КОДА МОРЗЕ"
5020 FOR IS=44 TO 127: D$=CHR$(IS)
5030 PRINT IS,D$: GOSUB 4000: NEXT IS
5040 RETURN
5100 REM * НЕПОСРЕДСТВЕННАЯ ПЕРЕДАЧА С КЛАВИАТУРЫ
5110 GOSUB 2000
5120 PRINT TAB(10);"НЕПОСРЕДСТВЕННАЯ ПЕРЕДАЧА С КЛАВИАТУРЫ"
5130 GOSUB 2100: PRINT TAB(14);" ВЫХОД В ОСНОВНОЕ МЕНЮ: '(ВК)'"
5140 PRINT: PRINT
5200 Y=USR(-2045)
5210 IF Y=13 THEN 5250
5220 IF Y=32 THEN 5240
5230 IF Y<44 OR Y>127 THEN 5200
5240 D$=CHR$(Y): PRINT D$;: GOSUB 4000: GOTO 5200
5250 PRINT: RETURN
5300 REM * ПЕРЕДАЧА ВИДИМОГО НА ЭКРАНЕ ТЕКСТА
5310 GOSUB 2000
5320 PRINT TAB(14);"ПЕРЕДАЕТСЯ ТРЕНИРОВОЧНЫЙ ТЕКСТ ..."
5330 LS=LEN(MS$)
5340 FOR IS=1 TO INT(LS/30)+1
5350 PRINT: PRINT TAB(4);
5360 FOR JS=1 TO 30: IF (IS-1)*30+JS>LS THEN 5380
5370 D$=MID$(MS$,(IS-1)*30+JS,1): PRINT D$;: GOSUB 4000
5380 NEXT JS: NEXT IS
5390 RETURN
5500 REM * ПЕРЕДАЧА НЕВИДИМОГО НА ЭКРАНЕ ТЕКСТА
5510 GOSUB 2000
5520 PRINT TAB(14);"ПЕРЕДАЕТСЯ ТРЕНИРОВОЧНЫЙ ТЕКСТ ..."
5530 LS=LEN(MS$)
5540 FOR IS=1 TO LS
5550 D$=MID$(MS$,IS,1): GOSUB 4000: NEXT IS
5560 RETURN
6000 REM * РАСПЕЧАТКА ТРЕНИРОВОЧНОГО ТЕКСТА
6010 GOSUB 2000
6020 PRINT TAB(18);"ТРЕНИРОВОЧНЫЙ ТЕКСТ:": PRINT
6030 LS=LEN(MS$)
6040 FOR IS=1 TO INT(LS/30)+1
6050 PRINT TAB(14);MID$(MS$,(IS-1)*30+1,30)
6060 NEXT IS
6070 PRINT: PRINT TAB(10);
6080 PRINT "ЧТОБЫ ПРОДОЛЖИТЬ, НАЖМИТЕ ЛЮБУЮ КЛАВИШУ ..."
6090 Y=USR(-2045): IF Y=255 THEN 6090
6100 RETURN
7000 REM * ГЕНЕРАЦИЯ ТЕКСТА, СОСТОЯЩЕГО ИЗ ГРУПП ЗНАКОВ
7010 GOSUB 2000
7020 PRINT TAB(12);"ГЕНЕРИРУЕТСЯ ТРЕНИРОВОЧНЫЙ ТЕКСТ ..."
7030 MS$="": LS=LEN(ST$)
7040 FOR IS=1 TO 40: FOR JS=1 TO 5
7050 MS$=MS$+MID$(ST$,INT(RND(1)*LS)+1,1): NEXT JS
7060 MS$=MS$+" ": NEXT IS
7070 RETURN
8000 REM * НАЗНАЧЕНИЕ СКОРОСТИ ПЕРЕДАЧИ
8010 GOSUB 2000
8020 PRINT TAB(16);"ВВЕДИТЕ СКОРОСТЬ ПЕРЕДАЧИ:"
8030 PRINT TAB(16);"ОТ  25  ДО  150  ЗНАКОВ/МИН"
8040 PRINT: PRINT TAB(14);: INPUT SP
8050 IF SP<25 OR SP>150 THEN 8010
8060 POKE 6638,INT(6000/SP): RETURN
8100 ST$=NT$: RETURN: REM * ЦИФРЫ
8200 ST$=LT$: RETURN: REM * БУКВЫ - ЛАТИНСКИЕ
8300 ST$=KT$: RETURN: REM * БУКВЫ - КИРИЛЛИЦА
8400 ST$=NT$+LT$: RETURN: REM * ЦИФРЫ И БУКВЫ - ЛАТИНСКИЕ
8500 ST$=NT$+KT$: RETURN: REM * ЦИФРЫ И БУКВЫ - КИРИЛЛИЦА
8600 REM * НАЗНАЧЕНИЕ ОРИГИНАЛЬНОГО НАБОРА ЗНАКОВ
8610 GOSUB 2000: GOSUB 2100
8620 PRINT TAB(18); "ВВЕДИТЕ НАБОР ЗНАКОВ:"
8630 INPUT ST$: RETURN
8700 REM * ВВОД ТРЕНИРОВОЧНОГО ТЕКСТА
8710 GOSUB 2000: GOSUB 2100: MS$=""
8720 PRINT TAB(14); "ВВЕДИТЕ ТРЕНИРОВОЧНЫЙ ТЕКСТ:"
8730 INPUT ST$: IF ST$="" THEN 8760
8740 MS$=MS$+LEFT$(ST$,250-LEN(MS$))
8750 IF LEN(MS$)<250 THEN 8730
8760 RETURN
9999 REM ****************** КОНЕЦ **********************************
```
