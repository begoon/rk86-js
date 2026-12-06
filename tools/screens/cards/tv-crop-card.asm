; TV crop test card for the screenshot tests (tools/screens.ts,
; SCREENSHOT-TESTING.md). Its scenario turns on the TV crop
; (screen.tv_crop, tvWindow in src/lib/web/renderer.ts), which shows
; only the part of the 78x30 frame an old TV shows: columns 6-73, rows
; 2-28.
;
; The card fills the monitor's video buffer with dots and draws a box on
; the window's edges: rows 2 and 28, columns 6 and 73. With the crop the
; box is the border of the capture; without it the dots around it show.
; RK86 glyphs 60h-7Fh are Cyrillic, so all text is upper case.

vbuf    equ 76D0h
width   equ 78
height  equ 30
left    equ 6
right   equ 73
top     equ 2
bottom  equ 28

        org 0
        section card

start:
        lxi sp, 75FFh
        ; dots everywhere
        lxi h, vbuf
        lxi b, width * height
dots:
        mvi m, 2Eh
        inx h
        dcx b
        mov a, b
        ora c
        jnz dots
        ; top and bottom edges
        lxi h, vbuf + top * width + left
        call hline
        lxi h, vbuf + bottom * width + left
        call hline
        ; left and right edges
        lxi h, vbuf + (top + 1) * width + left
        call vline
        lxi h, vbuf + (top + 1) * width + right
        call vline
        ; caption
        lxi h, vbuf + 15 * width + 30
        lxi d, caption
text:
        ldax d
        ora a
        jz done
        mov m, a
        inx h
        inx d
        jmp text
done:
        jmp done

; right - left + 1 dashes from HL.
hline:
        mvi b, right - left + 1
hline_next:
        mvi m, 2Dh
        inx h
        dcr b
        jnz hline_next
        ret

; bottom - top - 1 bars down from HL.
vline:
        mvi b, bottom - top - 1
        lxi d, width
vline_next:
        mvi m, 49h
        dad d
        dcr b
        jnz vline_next
        ret

caption:
        db "TV WINDOW 6-73 X 2-28", 0
