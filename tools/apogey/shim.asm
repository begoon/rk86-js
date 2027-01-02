; Support code for games ported from the Apogey BK-01 to Radio-86RK.
; The VI53 timer becomes INTE tones. The DMA stops the CPU but never stopped the
; timer: port.ts sets SHARE, the program's part of the time in 1/256.
half:   dw 440 * SHARE / 256 ; half of the counter of the chosen channel, in CPU ticks
lowbyte: db 0            ; its low byte, written first
flip:   db 0            ; 0 - the next write is the low byte
timer:  db 0            ; writes that no longer matter
seed:   dw 1234h

; was STA EC00: the counter, low byte first
count:  push psw
        push h
        mov h, a
        lda flip
        xri 1
        sta flip
        mov a, h
        jz cnt_hi
        sta lowbyte
        jmp cnt_end
cnt_hi: ora a
        rar
        mov h, a
        lda lowbyte
        rar
        mov l, a
        ora h
        jz cnt_end      ; a zero counter is silence
        push d
        push b
        xchg
        lxi h, 0        ; HL = half * SHARE / 256
        lxi b, 8 * 256 + SHARE
scale1: mov a, c
        rar
        mov c, a
        jnc scale2
        dad d
scale2: call halve
        dcr b
        jnz scale1
        shld half
        pop b
        pop d
cnt_end: pop h
        pop psw
        ret

; was STA EC03: a new mode silences the channel
silence: push psw
        xra a
        sta flip
        pop psw
        di
        ret

; was CALL FD24: a beep of BC * 24 ticks, the counter is C * 257
beep:   push psw
        mov a, c
        call count
        call count
        call tonebc
        pop psw
        ret

; was DCX B / MOV A, B / ORA C / JNZ: the same time, sounding. The same for DE and HL
tonebc: push d
        mov d, b
        mov e, c
        call tonede
        pop d
        lxi b, 0
        ret
tonehl: push d
        xchg
        call tonede
        pop d
        lxi h, 0
        ret
tonede: push h
        push b
        mov h, d        ; 24 ticks a count there, 44 here: * 35 / 64
        mov l, e
        call halve
        mov d, h
        mov e, l
        call halve
        call halve
        call halve
        call halve
        mov b, h
        mov c, l
        call halve
        dad b
        dad d
        inx h
        xchg
        lxi h, 0
        lxi b, -44
tone1:  dad b
        jnc tone2
tone3:  dcx d
tone6:  mov a, d
        ora e
        jnz tone1
tone7:  di
        pop b
        pop h
        lxi d, 0
        ret
tone2:  push d
        xchg
        lhld half
        dad d
        lxi d, -177     ; an edge itself takes 177 ticks
        dad d
        jc tone4
        lxi h, 0
tone4:  lda level
        xri 1
        sta level
        jz tone_lo
        ei
        jmp tone5
tone_lo: di
tone5:  pop d
        mov a, e        ; 177 ticks are 4 turns of the loop, and this turn
        sui 5
        mov e, a
        mov a, d
        sbi 0
        mov d, a
        jnc tone6
        jmp tone7
level:  db 0
halve:  mov a, h
        ora a
        rar
        mov h, a
        mov a, l
        rar
        mov l, a
        ret

; was reading the running timer as a random number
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

; A times BC counts of 24 ticks, sounding
tonen:  push h
        push d
        lxi h, 0
ton1:   dad b
        jc ton2
        dcr a
        jnz ton1
        jmp ton3
ton2:   lxi h, 0ffffh
ton3:   xchg
        call tonede
        pop d
        pop h
        ret

; was a quick run of the counter down to zero
chirp:  push psw
        push h
        push d
        lxi h, SLIDE * 32
chirp1: push h
        shld half
        lxi d, 60
        call tonede
        pop h
        lxi d, -SLIDE
        dad d
        mov a, h
        ora l
        jnz chirp1
        pop d
        pop h
        pop psw
        ret

; was two channels beating against each other: a shot
noise:  push psw
        push b
        lxi b, 700
noise1: call rnd
        rar
        di
        jc noise2
        ei
noise2: dcx b
        mov a, b
        ora c
        jnz noise1
        di
        pop b
        pop psw
        ret
shim_end: nop
