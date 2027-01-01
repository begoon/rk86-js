; The card's ROM plays notes on the three channels of a VI53 timer while the
; program goes on. Here the speaker is the INTE line, so a note sounds only in
; the pauses of the game: slice takes the place of a pause and lets the voices
; take turns.

; was CALL F7AB: D = 0D starts note L on channel C, D = 0C plays it for C units
card:   push psw
        push b
        push d
        push h
        mov a, d
        cpi 0ch
        jc card9
        mov a, l
        lxi h, 0
        dcr a
        cpi 4fh         ; above 6 kHz or no such note: silence
        jnc card1
        add a
        lxi h, NOTES
        add l
        mov l, a
        mov a, h
        aci 0
        mov h, a
        mov a, m
        inx h
        mov h, m
        mov l, a
card1:  mov a, d
        cpi 0dh
        jnz beep
        xchg            ; DE = half a period
        lxi h, voices
        mov a, c
        ani 3
        cpi 3
        jz card2
        add a
        add l
        mov l, a
        mov a, h
        aci 0
        mov h, a
        mov m, e
        inx h
        mov m, d
        jmp card9
card2:  mvi b, 3
card3:  mov m, e
        inx h
        mov m, d
        inx h
        dcr b
        jnz card3
card9:  pop h
        pop d
        pop b
        pop psw
        ret
beep:   shld half
        lxi h, 0
beep1:  lxi d, 357      ; a unit is 8.8 ms
        dad d
        dcr c
        jnz beep1
        xchg
        call play
        di
        jmp card9

; a pause of LENGTH turns with music
slice:  push psw
        push b
        push d
        push h
        lxi h, turns
        dcr m
        jnz slice3
        mvi m, ROTATE
        mvi b, 3
slice1: lda voice
        inr a
        cpi 3
        jc slice2
        xra a
slice2: sta voice
        add a
        lxi h, voices
        add l
        mov l, a
        mov a, h
        aci 0
        mov h, a
        mov a, m
        inx h
        mov h, m
        mov l, a
        ora h
        jnz slice4
        dcr b
        jnz slice1
slice4: shld half
slice3: lhld phase      ; the time since the last slice
        lxi d, -GAP
        dad d
        jc slice5
        lhld half
        lda level
        xri 1
        call edge
slice5: shld phase
        lxi d, LENGTH
        call play
        pop h
        pop d
        pop b
        pop psw
        ret

; DE turns of 44 ticks of the tone in half, or of silence
play:   lhld half
        mov a, h
        ora l
        jz quiet
        lhld phase
        lxi b, -44
play1:  dad b
        jnc play3
        dcx d
play2:  mov a, d
        ora e
        jnz play1
        shld phase
        ret
play3:  push d
        xchg
        lhld half
        dad d
        lxi d, -190     ; an edge takes this long
        dad d
        jc play4
        lxi h, 0
play4:  lda level
        xri 1
        call edge
        pop d
        mov a, e
        sui 5
        mov e, a
        mov a, d
        sbi 0
        mov d, a
        jnc play2
        shld phase
        ret
quiet:  dcx d
        mov a, d
        ora e
        xthl
        xthl
        jnz quiet
        ret
edge:   sta level
        ora a
        jz edge1
        ei
        ret
edge1:  di
        ret
voices: dw 0, 0, 0
half:   dw 0
phase:  dw 0
voice:  db 0
turns:  db 1
level:  db 0
