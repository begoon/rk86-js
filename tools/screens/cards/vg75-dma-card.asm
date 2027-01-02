; VG75 + VT57 DMA test card for the screenshot tests (tools/screens.ts,
; SCREENSHOT-TESTING.md). A frame that a stop-DMA end-of-screen code ends
; early leaves the DMA address where it stopped, and the next frame
; starts there; the address goes back to the buffer start when the
; programmed count runs out (autoload). ATTACK.RK relies on this.
;
; Every key press shows the next phase: it fills a 78x30 buffer at 6000h,
; puts one control code at a row and column, programs the VG75 (Reset +
; SCN1-SCN4, Start Display) and the DMA channel 2 for
; the buffer (2340 bytes), then waits for a key (monitor getc).
;
; Each row starts with its letter (A for row 0, B for row 1, ...) and the
; other columns hold the column number's last digit, so the first frame
; shows the buffer as is and a shifted start is easy to read.
;
;   1  F3 (end of screen + stop DMA) at row 10 column 40: after the first
;      frame the screen starts at row 10 column 41, right after the
;      code, and the rows wrap through the buffer start
;   2  F2 (end of screen, DMA keeps running) at the same place: rows 0-10
;      up to column 39, then blank; no shift
;   3  F7 at the same place: bits 1 and 0 set, so the same as F3
;   4  FF at row 0 column 48 with 34 rows, the ATTACK.RK setup: the
;      screen starts at row 0 column 49 and row 0 ends up at the bottom
; RK86 glyphs 60h-7Fh are Cyrillic, so all text is upper case.

getc    equ 0F803h
vbuf    equ 6000h
width   equ 78
height  equ 30

        org 0
        section card

start:
        lxi sp, 75FFh
        lxi h, phases
next_phase:
        mov a, m
        ora a
        jz finished
        sta code
        inx h
        mov a, m
        sta row
        inx h
        mov a, m
        sta col
        inx h
        mov a, m
        sta scn2
        inx h
        push h
        call fill
        call place
        call setup_crt
        call getc
        pop h
        jmp next_phase
finished:
        jmp finished

; Row letter in column 0, column digits after it.
fill:
        lxi h, vbuf
        mvi b, 0
fill_row:
        mvi c, 0
        mvi d, 30h
fill_col:
        mov a, c
        ora a
        jnz fill_digit
        mov a, b
        adi 41h
        jmp fill_put
fill_digit:
        mov a, d
fill_put:
        mov m, a
        inx h
        inr d
        mov a, d
        cpi 3Ah
        jnz fill_next
        mvi d, 30h
fill_next:
        inr c
        mov a, c
        cpi width
        jnz fill_col
        inr b
        mov a, b
        cpi height
        jnz fill_row
        ret

; The code byte at vbuf + row * width + col.
place:
        lxi h, vbuf
        lxi d, width
        lda row
place_row:
        ora a
        jz place_col
        dad d
        dcr a
        jmp place_row
place_col:
        lda col
        mov e, a
        mvi d, 0
        dad d
        lda code
        mov m, a
        ret

setup_crt:
        lxi h, 0C001h
        mvi m, 0
        dcx h
        mvi m, 4Dh
        lda scn2
        mov m, a
        mvi m, 99h
        mvi m, 93h
        inx h
        mvi m, 27h
        mov a, m                ; drop an old IR
sc_vrtc:
        mov a, m
        ani 20h
        jz sc_vrtc
        lxi h, 0E008h
        mvi m, 80h
        mvi l, 4
        mvi m, 0
        mvi m, 60h
        inr l
        ; count = 2340 - 1 = 0923h, read transfer (4000h)
        mvi m, 23h
        mvi m, 49h
        mvi l, 8
        mvi m, 0A4h
        ret

code:   db 0
row:    db 0
col:    db 0
scn2:   db 0

; code, row, column, SCN2 (rows - 1)
phases:
        db 0F3h, 10, 40, 1Dh
        db 0F2h, 10, 40, 1Dh
        db 0F7h, 10, 40, 1Dh
        db 0FFh, 0, 48, 21h
        db 0
