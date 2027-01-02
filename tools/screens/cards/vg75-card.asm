; VG75 (i8275) test card for the screenshot tests (tools/screens.ts,
; SCREENSHOT-TESTING.md). Catalog programs start with clean RAM and rarely
; leave anything visible after a row or frame end code, so a change to
; that handling would not show in their captures. This program draws
; frames that show each case on purpose.
;
; Every key press shows the next phase: it fills a video buffer at 6000h,
; programs the VG75 (Reset + SCN1-SCN4, Start Display) and the DMA
; channel 2 for that buffer, then waits for a key (monitor getc).
;
;   1-2    row end codes F0 F1 F4 F5 F8 F9 FC FD (bit 1 clear),
;          transparent and visible mode
;   3-11   each frame end code F2 F3 F6 F7 FA FB FE FF (bit 1 set,
;          transparent), F2 (visible)
;   12-15  field attributes 80-BF: transparent, visible, 8 and 12 scan
;          lines per row
;   16     64x25 geometry
;
; The VG75 decodes only the two low bits of F0-FF: bit 1 ends the screen
; (else the row), bit 0 stops the DMA. A row whose DMA stopped makes the
; next row start right after the code; a frame whose DMA stopped makes
; the next frame start there (tools/screens/cards/vg75-dma-card.asm).
;
; Phase record: SCN1, SCN2, SCN3, SCN4, code, flags, table (word).
;   code   byte substituted for the placeholders in the table:
;          01h = the code byte itself, 02h = the code as two hex digits
;   flags  bit 0: draw the field attribute grid
;   table  text entries: row, column, bytes..., 0; the list ends with FFh,
;          FEh + word continues with the entries at that address
; RK86 glyphs 60h-7Fh are Cyrillic, so all text is upper case.

getc    equ 0F803h
vbuf    equ 6000h

        org 0
        section card

start:
        lxi sp, 75FFh
        lxi h, phases
next_phase:
        mov a, m
        ora a
        jz finished
        push h
        call show_phase
        call getc
        pop h
        lxi d, 8
        dad d
        jmp next_phase
finished:
        jmp finished

; HL -> phase record.
show_phase:
        mov a, m
        sta scn1
        ani 7Fh
        inr a
        sta width
        inx h
        mov a, m
        sta scn2
        ani 3Fh
        inr a
        sta height
        inx h
        mov a, m
        sta scn3
        inx h
        mov a, m
        sta scn4
        inx h
        mov a, m
        sta code
        inx h
        mov a, m
        sta flags
        inx h
        mov e, m
        inx h
        mov d, m
        push d

        ; size = width * height
        lxi h, 0
        lda width
        mov e, a
        mvi d, 0
        lda height
        mov b, a
sp_mul:
        dad d
        dcr b
        jnz sp_mul
        shld size

        ; DMA count = (size - 1) | 4000h (read transfer)
        dcx h
        mov a, h
        ori 40h
        mov h, a
        shld dmacnt

        ; fill the buffer with spaces
        lhld size
        mov b, h
        mov c, l
        lxi h, vbuf
sp_clear:
        mvi m, 20h
        inx h
        dcx b
        mov a, b
        ora c
        jnz sp_clear

        pop d
        call draw_table
        lda flags
        ani 1
        cnz attr_grid
        jmp setup_crt

; DE -> table.
draw_table:
        ldax d
        cpi 0FFh
        rz
        cpi 0FEh
        jnz dt_entry
        xchg
        inx h
        mov e, m
        inx h
        mov d, m
        jmp draw_table
dt_entry:
        mov b, a
        inx d
        ldax d
        mov c, a
        inx d
        call cell_addr
dt_char:
        ldax d
        inx d
        ora a
        jz draw_table
        cpi 1
        jnz dt_hex
        lda code
        mov m, a
        inx h
        jmp dt_char
dt_hex:
        cpi 2
        jnz dt_plain
        lda code
        call put_hex
        jmp dt_char
dt_plain:
        mov m, a
        inx h
        jmp dt_char

; HL = vbuf + B * width + C; keeps DE.
cell_addr:
        push d
        lxi h, vbuf
        lda width
        mov e, a
        mvi d, 0
        mov a, b
        ora a
ca_row:
        jz ca_col
        dad d
        dcr a
        jmp ca_row
ca_col:
        mov e, c
        dad d
        pop d
        ret

; A as two hex digits at HL, HL advanced.
put_hex:
        push psw
        rrc
        rrc
        rrc
        rrc
        call put_nibble
        pop psw
put_nibble:
        ani 0Fh
        adi 30h
        cpi 3Ah
        jc pn_store
        adi 7
pn_store:
        mov m, a
        inx h
        ret

; Field attributes 80h-BFh in four columns of 16 from row 2:
; "8X", space, the FA byte, "TEXT", then FA 80h to end the field.
attr_grid:
        xra a
ag_next:
        sta idx
        ani 0Fh
        adi 2
        mov b, a
        lda idx
        rrc
        rrc
        rrc
        rrc
        ani 0Fh
        mov e, a
        mvi d, 0
        lxi h, ag_cols
        dad d
        mov c, m
        call cell_addr
        lda idx
        ori 80h
        call put_hex
        mvi m, 20h
        inx h
        lda idx
        ori 80h
        mov m, a
        inx h
        mvi m, 54h
        inx h
        mvi m, 45h
        inx h
        mvi m, 58h
        inx h
        mvi m, 54h
        inx h
        mvi m, 80h
        lda idx
        inr a
        cpi 64
        jnz ag_next
        ret
ag_cols:
        db 1, 20, 39, 58

setup_crt:
        lxi h, 0C001h
        mvi m, 0
        dcx h
        lda scn1
        mov m, a
        lda scn2
        mov m, a
        lda scn3
        mov m, a
        lda scn4
        mov m, a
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
        lda dmacnt
        mov m, a
        lda dmacnt + 1
        mov m, a
        mvi l, 8
        mvi m, 0A4h
        ret

scn1:   db 0
scn2:   db 0
scn3:   db 0
scn4:   db 0
code:   db 0
flags:  db 0
width:  db 0
height: db 0
idx:    db 0
size:   dw 0
dmacnt: dw 0

phases:
        db 4Dh, 1Dh, 99h, 93h, 0, 0
        dw rowcodes_transparent
        db 4Dh, 1Dh, 99h, 0D3h, 0, 0
        dw rowcodes_visible
        db 4Dh, 1Dh, 99h, 93h, 0F2h, 0
        dw frameend_transparent
        db 4Dh, 1Dh, 99h, 93h, 0F3h, 0
        dw frameend_transparent
        db 4Dh, 1Dh, 99h, 93h, 0F6h, 0
        dw frameend_transparent
        db 4Dh, 1Dh, 99h, 93h, 0F7h, 0
        dw frameend_transparent
        db 4Dh, 1Dh, 99h, 93h, 0FAh, 0
        dw frameend_transparent
        db 4Dh, 1Dh, 99h, 93h, 0FBh, 0
        dw frameend_transparent
        db 4Dh, 1Dh, 99h, 93h, 0FEh, 0
        dw frameend_transparent
        db 4Dh, 1Dh, 99h, 93h, 0FFh, 0
        dw frameend_transparent
        db 4Dh, 1Dh, 99h, 0D3h, 0F2h, 0
        dw frameend_visible
        db 4Dh, 1Dh, 99h, 93h, 0, 1
        dw attr_transparent
        db 4Dh, 1Dh, 99h, 0D3h, 0, 1
        dw attr_visible
        db 4Dh, 1Dh, 77h, 0D3h, 0, 1
        dw attr_lines8
        db 4Dh, 1Dh, 5Bh, 0D3h, 0, 1
        dw attr_lines12
        db 3Fh, 18h, 99h, 93h, 0, 0
        dw geometry
        db 0

rowcodes_transparent:
        db 0, 1, "ROW END CODES, TRANSPARENT MODE: TEXT AFTER A CODE IS HIDDEN TO", 0
        db 0FEh
        dw rowcodes_header
rowcodes_visible:
        db 0, 1, "ROW END CODES, VISIBLE MODE: TEXT AFTER A CODE IS HIDDEN TO", 0
rowcodes_header:
        db 1, 1, "THE END OF ITS ROW; F1 F5 F9 FD STOP THE DMA: THE NEXT ROW SHIFTS", 0
        db 3, 1, "F0 ROW END>", 0F0h, "HIDDEN TAIL", 0
        db 4, 1, "ROW AFTER F0", 0
        db 5, 1, "F1 ROW END>", 0F1h, "HIDDEN TAIL", 0
        db 6, 1, "ROW AFTER F1", 0
        db 7, 1, "F4 ROW END>", 0F4h, "HIDDEN TAIL", 0
        db 8, 1, "ROW AFTER F4", 0
        db 9, 1, "F5 ROW END>", 0F5h, "HIDDEN TAIL", 0
        db 10, 1, "ROW AFTER F5", 0
        db 11, 1, "F8 ROW END>", 0F8h, "HIDDEN TAIL", 0
        db 12, 1, "ROW AFTER F8", 0
        db 13, 1, "F9 ROW END>", 0F9h, "HIDDEN TAIL", 0
        db 14, 1, "ROW AFTER F9", 0
        db 15, 1, "FC ROW END>", 0FCh, "HIDDEN TAIL", 0
        db 16, 1, "ROW AFTER FC", 0
        db 17, 1, "FD ROW END>", 0FDh, "HIDDEN TAIL", 0
        db 18, 1, "ROW AFTER FD", 0
        db 20, 1, "F0 IN COLUMN 0 OF THE NEXT ROW HIDES ALL OF IT:", 0
        db 21, 0, 0F0h, "HIDDEN WHOLE ROW", 0
        db 22, 1, "ROW AFTER IT", 0
        db 24, 72, "EDGE>", 0F0h, 0
        db 25, 1, "ROW AFTER F0 IN THE LAST COLUMN", 0
        db 29, 1, "LAST ROW (29) IS VISIBLE", 0
        db 0FFh

frameend_transparent:
        db 0, 1, "FRAME END CODE ", 2, ", TRANSPARENT MODE: ROWS BELOW ROW 2 ARE EMPTY", 0
        db 0FEh
        dw frameend
frameend_visible:
        db 0, 1, "FRAME END CODE ", 2, ", VISIBLE MODE: ROWS BELOW ROW 2 ARE EMPTY", 0
frameend:
        db 1, 1, "WITH BIT 0 SET THE NEXT FRAMES START AFTER THE CODE", 0
        db 2, 1, "BEFORE>", 1, "HIDDEN TAIL", 0
        db 3, 1, "HIDDEN ROW 3", 0
        db 15, 1, "HIDDEN ROW 15", 0
        db 29, 1, "HIDDEN LAST ROW", 0
        db 0FFh

attr_transparent:
        db 0, 1, "FIELD ATTRIBUTES 80-BF, TRANSPARENT MODE (SCN4 BIT 6 = 0)", 0
        db 0FEh
        dw attr_legend
attr_visible:
        db 0, 1, "FIELD ATTRIBUTES 80-BF, VISIBLE MODE (SCN4 BIT 6 = 1)", 0
        db 0FEh
        dw attr_legend
attr_lines8:
        db 0, 1, "FIELD ATTRIBUTES, VISIBLE MODE, 8 SCAN LINES, UNDERLINE ON LINE 7", 0
        db 0FEh
        dw attr_legend
attr_lines12:
        db 0, 1, "FIELD ATTRIBUTES, VISIBLE MODE, 12 SCAN LINES, UNDERLINE ON LINE 5", 0
attr_legend:
        db 19, 1, "D0 HIGHLIGHT  D1 BLINK  D2 GPA0  D3 GPA1  D4 REVERSE  D5 UNDERLINE", 0
        db 29, 1, "LAST ROW (29)", 0
        db 0FFh

geometry:
        db 0, 0, "TOP LEFT", 0
        db 0, 55, "TOP RIGHT", 0
        db 12, 23, "64 X 25 CHARACTERS", 0
        db 24, 0, "BOTTOM LEFT", 0
        db 24, 52, "BOTTOM RIGHT", 0
        db 0FFh
