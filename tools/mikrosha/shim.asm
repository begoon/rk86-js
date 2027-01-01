; Support code for games ported from Mikrosha to Radio-86RK.
; The VI53 timer becomes INTE tones, the keyboard matrix is translated.
period: db 5        ; was D802: high byte of the counter, 5 as the Mikrosha monitor sets it
timer:  db 0        ; was D800, D801, D803 (writes only)
kbout:  db 0ffh     ; was C001: selected keyboard lines
seed:   dw 1234h

; was STA C002: bit 1 opens the speaker
gate:   push psw
        ani 2
        jz gate_off
        pop psw
        ei
        ret
gate_off: pop psw
        di
        ret

; was DCR A / JNZ $-1
tonea:  push d
        ora a
        rar
        mov e, a
        ora a
        rar
        ora a
        rar
        add e
        mov e, a
        mvi d, 0
        call tonede
        pop d
        ret

; the same for a delay counted in BC and in HL
tonebc: push d
        mov d, b
        mov e, c
        call tonede
        mov b, d
        mov c, e
        pop d
        ret
tonehl: push d
        xchg
        call tonede
        xchg
        pop d
        ret

; the length of a console output, and of the monitor's beep (07)
tones:  push d
        lxi d, 24
        call tonede
        pop d
        ret
tonel:  push d
        lxi d, 4096
        call tonede
        pop d
        ret

; was DCX D / MOV A, D / ORA E / JNZ: the same time, sounding at the period.
; The DMA stops the CPU but never stopped the timer, so 128 ticks of the timer
; are only 94 ticks of the program on the monitor's screen, and fewer on others:
; port.ts puts the delay of the game's screen in place of TURN and STRETCH.
tonede: push b
        push h
        STRETCH
        lda period
        ora a
        jnz tone0
        inr a
tone0:  mov h, a
        mvi l, 0
tone1:  mov a, l
        xri 1
        mov l, a
        jz tone_lo
        ei
        jmp tone2
tone_lo: di
tone2:  mov c, h
        jmp tone6       ; the first turn is short: the speaker took its time
tone3:  TURN
tone4:  dcr b
        jnz tone4
tone6:  mov a, e
        sui 4
        mov e, a
        jnc tone5
        mov a, d
        ora a
        jz tone_end
        dcr d
tone5:  dcr c
        jnz tone3
        jmp tone1
tone_end: di
        pop h
        pop b
        lxi d, 0
        xra a
        ret

; was LDA D801: the running timer was the random number
rnd:    push h
        push d
        lhld seed
        mov d, h
        mov e, l
        dad h
        dad h
        dad d
        lxi d, 3619h
        dad d
        shld seed
        mov a, h
        xra l
        pop d
        pop h
        ret

; was CALL FEEA: every poll stirs the random number
key:    push h
        lhld seed
        inx h
        shld seed
        pop h
        jmp 0f81bh

; was LDA C002: SHIFT is bit 7 on Mikrosha and bit 5 here, RUS the reverse
mods:   push b
        lda 8002h
        mov b, a
        ani 5fh
        mov c, a
        mov a, b
        ani 20h
        jz mods1
        mov a, c
        ori 80h
        mov c, a
mods1:  mov a, b
        ani 80h
        jz mods2
        mov a, c
        ori 20h
        mov c, a
mods2:  mov a, c
        pop b
        ret

; was LDA C000: what the Mikrosha matrix returns for the lines in kbout
kbin:   push h
        push d
        push b
        mvi e, 0        ; result, bit 7 first
        mvi a, 7fh
        call column
        ori 80h         ; RK86 has the space here
        call bit_in
        mvi a, 0bfh
        call both
        mvi a, 0dfh
        call both
        mvi a, 0efh
        call both
        mvi a, 0f7h
        call both
        mvi a, 0fbh
        call both
        mvi a, 0feh
        call column
        mov l, a        ; column 0: HOME CLS AR2 F1 F2 F3 F4
        mvi a, 0fdh
        call column
        mov h, a        ; column 1: TAB PS VK ZB left up right down
        mvi a, 7fh
        call column
        mov d, a        ; column 7: bit 7 is the space
        lxi b, keys1
        call special
        lxi b, keys0
        call special
        mvi a, 0ffh
        sta 8000h
        mov a, e
        pop b
        pop d
        pop h
        ret
both:   call column
; line bits in A -> next result bit: 0 if a selected line is pressed
bit_in: mov b, a
        lda kbout
        ora b
        adi 1           ; carry only for FF
        mov a, e
        ral
        mov e, a
        ret
column: sta 8000h
        lda 8001h
        ret

; builds a line byte from a table of 8 entries, bit 7 first:
; 0 = L, 1 = H, 2 = D in the high nibble's place, mask in the next byte
special: push d
        mvi e, 8
        mvi a, 0
spec1:  push psw
        ldax b
        inx b
        ora a
        mov a, l
        jz spec3
        push b
        dcx b
        ldax b
        pop b
        dcr a
        mov a, h
        jz spec3
        mov a, d
spec3:  push h
        mov h, a
        ldax b
        inx b
        ana h
        pop h
        jz spec4
        pop psw
        stc
        jmp spec5
spec4:  pop psw
        ora a
spec5:  ral
        dcr e
        jnz spec1
        pop d
        jmp bit_in
keys1:  db 0,80h, 0,40h, 0,20h, 0,10h, 0,8, 0,1, 1,80h, 1,20h   ; F5 F4 F3 F2 F1 HOME down up
keys0:  db 1,40h, 1,10h, 0,2, 1,4, 1,2, 1,1, 0,4, 2,80h         ; right left CLS VK PS TAB AR2 space
shim_end: nop
