; Support code for colour-card games ported from the Partner 01.01 to Radio-86RK.
; The game keeps its own screen at 76D0, where it also looks for walls and
; enemies. The RK shows another one, PICTURE, where every tile of the colour
; card is replaced by a symbol of the RK font.
SHADOW  equ 76d0h
PICTURE equ 6bdch           ; ends with a page, at 7500

; A := the page of a table: BANK0, BANK1 or PLAIN. Tiles drawn from now on use it
setbank: sta bank
        ret

; the cell at HL has changed
show:   push psw
        push h
        push d
        mov a, h
        cpi 76h
        jc show1
        mov e, m
        db 16h          ; mvi d
bank:   db BANK0
        ldax d
        lxi d, PICTURE - SHADOW
        dad d
        mov e, a
        mov a, h
        cpi 75h         ; below the picture
        jnc show1
        mov m, e
show1:  pop d
        pop h
        pop psw
        ret

; was MOV M, A
put:    mov m, a
        jmp show

; was MVI M, data: the byte after the call
puti:   push psw
        push d
        push h
        lxi h, 6
        dad sp
        mov e, m
        inx h
        mov d, m
        ldax d
        inx d
        mov m, d
        dcx h
        mov m, e
        pop h
        pop d
        mov m, a
        pop psw
        jmp show

; draw the whole screen again: attributes choose the table, as on the card
sync:   push psw
        push b
        push d
        push h
        lxi h, SHADOW
        lxi b, PICTURE
        mvi d, BANK0
sync1:  mov e, m
        ldax d
        stax b
        mov a, e
        ora a
        jm sync3
sync2:  inx h
        inr c
        jnz sync1
        inr b
        mov a, b
        cpi 75h
        jnz sync1
        call hide
        pop h
        pop d
        pop b
        pop psw
        ret
sync3:  cpi 0c0h
        jnc sync2
        ani 1ch
        mvi d, BANK0
        jz sync2
        cpi 0ch
        mvi d, PLAIN
        jz sync2
        mvi d, BANK1
        jmp sync2

; 37 rows of 8 lines, as on the card, so blocks join up. The picture is the first
; 30 rows, a stop code ends the frame there
start:  call sync
; MARGIN
        lxi h, 7500h
        mvi b, 7
start1: mvi m, 0
        inx h
        dcr b
        jnz start1
        mvi m, 0f3h
        lxi h, 0c001h
        mvi m, 0
        dcx h
        mvi m, 4dh
        mvi m, 64h
        mvi m, 77h
        mvi m, 53h
        inx h
        mvi m, 27h
        mov a, m
start2: mov a, m        ; the DMA is set during the vertical retrace
        ani 20h
        jz start2
        lxi h, 0e008h
        mvi m, 80h
        mvi l, 4
        mvi m, (PICTURE - INDENT) & 255
        mvi m, (PICTURE - INDENT) >> 8
        inr l
        mvi m, (7507h - PICTURE + INDENT) & 255
        mvi m, ((7507h - PICTURE + INDENT) >> 8) + 40h
        mvi l, 8
        mvi m, 0a4h
; no cursor: every character printed by the monitor brings it back
hide:   mvi a, 80h
        sta 0c001h
        mvi a, 0ffh
        sta 0c000h
        sta 0c000h
        ret

; DE turns of 114 ticks, the time of a byte in the Partner's checksum (F82A).
; DE must be even: every turn swaps HL with the top of the stack
pause:  xthl
        xthl
        xthl
        xthl
        xthl
        dcx d
        mov a, d
        ora e
        jnz pause
        ret

; was CALL F80F: copies HL..DE to BC (on the RK it prints a character)
move:   mov a, m
        stax b
        inx b
        mov a, h
        cmp d
        jnz move1
        mov a, l
        cmp e
        rz
move1:  inx h
        jmp move
