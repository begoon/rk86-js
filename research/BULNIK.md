# Игра Бульник: BULNIK.GAM only prints a picture

BULNIK.GAM is listed as a game, but it draws a face and halts. This is
the whole program, not a damaged or cut copy.

| File       | Range     | Checksum | E6 marker |
|------------|-----------|----------|-----------|
| BULNIK.GAM | 0100–05FF | C603     | yes       |

## The whole program

```
0100  21 09 01   LXI H, 0109   ; address of the picture
0103  CD 18 F8   CALL F818     ; Monitor: print string
0106  76         HLT
0107  00 00                    ; unused
0109  1F ...                   ; the string: clear screen, then the face
0548  00                       ; end of string
0549–05FF        zeros
```

- **No hidden code.** 0109–0547 is all string data: spaces, `{` (Ш),
  `o`, `h` (Х), `!` and cursor movement codes. Only zeros follow it.
- **No input, sound or animation.** The keyboard is never read. The
  machine has no interrupts, so only a reset leaves the HLT.
- **The file is intact.** The checksum computed over 0100–05FF matches
  the one stored in the file.

The picture is a face with big ears and an open mouth above a line
`ХХХХ… ХХХХ!!!!!!!!`, which looks like laughter. The program is probably
a joke on whoever loads the «game»; nothing in the file says so.

## How it was checked

- Bytes read from a hex dump; checksum recomputed and compared with the
  trailer.
- Emulator run, which stops at the HLT with the face on the screen:
  `bun src/lib/terminal/rk86_terminal.ts --headless --turbo --exit-halt --timeout 20 --screen out.txt --trace trace.txt --trace-from 0x100 static/files/BULNIK.GAM`.
