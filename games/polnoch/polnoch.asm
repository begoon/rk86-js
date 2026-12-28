; ПОЛНОЧЬ. Радио-86РК, 32 Кб.
; Данные (кадры, детали комнат, комнаты) добавляет build.ts.

vg75_data   equ 0C000h
vg75_cmd    equ 0C001h
dma_addr    equ 0E004h
dma_count   equ 0E005h
dma_mode    equ 0E008h
kbd_cols    equ 8000h
kbd_rows    equ 8001h
putc        equ 0F809h
init_video  equ 0F82Dh
prompt      equ 0F86Ch

row_len     equ 78
screen_rows equ 36
screen_len  equ screen_rows * row_len
storey      equ 11
first_floor equ 12              ; строка пола верхнего яруса
pace        equ 3               ; кадров ВГ75 на шаг игры

buf_b       equ 6B00h
buf_a       equ 6000h
stack       equ 6000h
backdrop    equ 5400h           ; комната без героя
chars       equ 5300h           ; 16 символов, затем 16 зеркальных

K_ACT       equ 01h
K_LEFT      equ 10h
K_UP        equ 20h
K_RIGHT     equ 40h
K_DOWN      equ 80h

; Команды сценариев движения; остальное - пары "кадр, сдвиг вперёд".
GOTO        equ 80h
CALL_       equ 81h
CAREFUL     equ 80h             ; в сдвиге: не сходить с края

            org 0
start:
            lxi sp, stack
            call release_key
            lxi h, cell_chars
            lxi d, chars
            mvi b, 32
@copy:
            mov a, m
            stax d
            inx h
            inx d
            dcr b
            jnz @copy
            lda intro
            ora a
            cnz title
restart:
            lxi sp, stack
            call clear_vars
            mvi a, 0FFh             ; нажатое до сих пор не действует
            sta used
            call load_room
            call place_actors
            lxi h, buf_a
            shld front
            lxi h, buf_b
            shld back
            call copy_all
            call setup_video

main_loop:
            call read_keys
            call move_carriage
            call support
            call step_hero
            call step_guard
            call drink
            call crumble
            call poll
            call turn_gears
            call poll
            lxi h, blade_rect_0
            call restore
            lxi h, blade_rect_1
            call restore
            lxi h, carriage_rect
            call restore
            lxi h, guard_rect
            call restore
            lxi h, hero_rect
            call restore
            lxi h, flask_rect
            call restore
            lxi h, door_rect
            call restore
            lxi h, debris_rect
            call restore
            call copy_gears
            call copy_crumbs
            call show_lives
            call poll
            call draw_carriage
            call draw_blades
            call poll
            call draw_debris
            call draw_guard
            lda guard_x
            ora a
            jz @alone
            call swap               ; лезвия бьют и стражника
            call check_blades
            call swap
@alone:
            call poll
            call draw_hero
            call check_blades
            call clock
            call present
            jmp main_loop

clear_vars:
            lxi h, vars
            mvi b, vars_end - vars
@zero:
            mvi m, 0
            inx h
            dcr b
            jnz @zero
            ret

; --------------------------------------------------------- клавиши ---

; raw - что нажато, keys - без уже отработанных нажатий.
read_keys:
            mvi a, 0FEh
            sta kbd_cols
            lda kbd_rows
            ani 4                   ; АР2
            jz exit
            mvi a, 0FBh             ; 0-7: сразу в комнату (для проб), 0 - десятая
            sta kbd_cols
            lda kbd_rows
            cma
            ora a
            mvi b, 0FEh
            jnz select_room
            mvi a, 0F7h             ; 8, 9, затем *, ; - 11 и 12
            sta kbd_cols
            lda kbd_rows
            cma
            ani 0Fh
            mvi b, 6
            jnz select_room
            mvi a, 0EFh             ; A-G - комнаты 13-19
            sta kbd_cols
            lda kbd_rows
            cma
            ora a
            mvi b, 9
            jnz select_room
            mvi a, 0DFh             ; H-L - комнаты 20-24
            sta kbd_cols
            lda kbd_rows
            cma
            ora a
            mvi b, 17
            jnz select_room
            mvi a, 7Fh
            sta kbd_cols
            lda kbd_rows
            ral
            cmc
            mvi a, 0
            ral
            mov b, a
            mvi a, 0FDh
            sta kbd_cols
            lda kbd_rows
            cma
            ani 0F0h
            ora b
            sta raw
            lxi h, seed
            add m
            mov m, a
            lda raw
            mov b, a
            lda used
            ana b
            sta used
            cma
            ana b
            sta keys
            ret

select_room:
@bit:
            inr b
            rrc
            jnc @bit
            mov a, b
            cpi 0FFh
            jnz @digit
            mvi a, 9
            jmp @go
@digit:
            cpi 9
            jc @go
            inr a
@go:
            cpi room_count
            rnc
            sta room
            call release_key
            jmp restart

; Клавиши из A не действуют, пока их не отпустят.
consume:
            mov b, a
            lda used
            ora b
            sta used
            ret

; B = клавиша "вперёд", C = "назад", A = keys.
directions:
            lxi b, (K_RIGHT << 8) | K_LEFT
            lda dir
            ora a
            jp @right
            lxi b, (K_LEFT << 8) | K_RIGHT
@right:
            lda keys
            ret

; ------------------------------------------------------- сценарии ---

step_hero:
            lhld script
            mov a, m
            cpi GOTO
            jc @frame
            inx h
            mov e, m
            inx h
            mov d, m
            inx h
            jz @goto
            shld script
            lxi h, step_hero
            push h
            xchg
            pchl
@goto:
            xchg
            shld script
            jmp step_hero
@frame:
            mov b, a
            lda look
            add b
            sta frame
            inx h
            mov a, m
            inx h
            shld script
; Сдвигает героя вперёд на A клеток (бит 7: не сходить с края).
move:
            mov c, a
            ani 7Fh
            rz
            mov b, a
@cell:
            lda level
            mov d, a
            lda dir
            mov e, a
            lda hero_x
            add e
            mov l, a                ; новое место
            add e
            add e
            add e
            call tile_at
            cpi 2
            rz                      ; стена
            mov a, c
            ora a
            jp @go
            mov a, l
            call tile_at
            rz                      ; край
@go:
            call blocked
            rc
            call weighed
            rc
            mov a, l
            sta hero_x
            dcr b
            jnz @cell
            ret

go:
            shld script
            ret

s_stand:    db CALL_
            dw ctl_stand
s_idle:     db f_stand1, 0, GOTO
            dw s_stand
s_breath:   db f_stand2, 0, GOTO
            dw s_stand

s_turn:     db f_turn1, 0, CALL_
            dw flip
            db f_turn2, 0, GOTO
            dw s_stand

s_start:    db f_start1, 1 | CAREFUL, f_start2, 1 | CAREFUL
s_run:      db CALL_
            dw ctl_run
            db f_run1, 2, CALL_
            dw ctl_run
            db f_run2, 2, CALL_
            dw snd_step
            db CALL_
            dw ctl_run
            db f_run3, 1, CALL_
            dw ctl_run
            db f_run4, 2, CALL_
            dw ctl_run
            db f_run5, 2, CALL_
            dw ctl_run
            db f_run6, 2, CALL_
            dw snd_step
            db CALL_
            dw ctl_run
            db f_run7, 1, CALL_
            dw ctl_run
            db f_run8, 2, GOTO
            dw s_run

s_stop:     db f_stop1, 2 | CAREFUL, f_stop2, 1 | CAREFUL, f_stop3, 1 | CAREFUL, GOTO
            dw s_stand
s_back:     db f_stop1, 2 | CAREFUL, f_stop2, 1 | CAREFUL, GOTO
            dw s_turn
s_slide:    db f_crouch2, 2 | CAREFUL, f_crouch3, 2 | CAREFUL, f_crouch3, 1 | CAREFUL, GOTO
            dw s_low
s_wall:     db f_stop3, 0, GOTO
            dw s_stand

s_step:     db f_step1, 1 | CAREFUL, f_step2, 1 | CAREFUL, f_step3, 1 | CAREFUL, f_step4, 1 | CAREFUL
            db GOTO
            dw s_stand

s_lever:    db f_crouch1, 0, f_crouch2, 0, f_crouch2, 0, f_crouch1, 0, GOTO
            dw s_stand
s_crouch:   db f_crouch1, 0, f_crouch2, 0
s_low:      db CALL_
            dw ctl_low
            db f_crouch3, 0, GOTO
            dw s_low
s_rise:     db f_crouch2, 0, f_crouch1, 0, GOTO
            dw s_stand

; Прыжок с места: сначала к самому краю, если он близко.
s_leap:     db f_crouch1, 2 | CAREFUL, f_leap1, 2 | CAREFUL, CALL_
            dw snd_step
            db f_leap2, 2, f_leap3, 3, f_leap3, 3, f_leap4, 3, f_leap5, 2, f_leap6, 2
            db CALL_
            dw landing
            db f_crouch1, 0, GOTO
            dw s_stand
s_long:     db CALL_
            dw snd_step
            db f_leap2, 3, f_leap3, 3, f_leap3, 3, f_leap4, 3, f_leap4, 3, f_leap5, 3, f_leap6, 3
            db CALL_
            dw landing
            db GOTO
            dw s_run

; Прыжок вверх: без карниза и с карнизом в target.
s_hop:      db f_crouch1, 0, f_reach1, 0, f_reach2, 0, f_reach3, 0, f_reach3, 0, f_reach2, 0, CALL_
            dw snd_step
            db f_crouch1, 0, GOTO
            dw s_stand
s_grab:     db CALL_
            dw slide
            db f_crouch1, 0, CALL_
            dw slide
            db f_reach1, 0, CALL_
            dw slide
            db f_reach2, 0, CALL_
            dw slide
            db f_reach3, 0
s_catch:    db CALL_
            dw caught
            db f_hang2, 0, f_hang2, 0
s_hang:     db CALL_
            dw ctl_hang
            db f_hang1, 0, GOTO
            dw s_hang
s_climb:    db f_climb1, 0, f_climb2, 0, f_climb3, 0, f_climb3, 0, f_climb4, 0
            db f_climb5, 0, f_climb6, 0, f_climb7, 0, CALL_
            dw climbed
            db f_crouch1, 0, GOTO
            dw s_stand
s_lower:    db f_climb7, 0, f_climb6, 0, f_climb5, 0, f_climb4, 0, f_climb3, 0
            db f_climb2, 0, f_climb1, 0, GOTO
            dw s_catch

s_fall:     db CALL_
            dw fall
            db f_fall1, 0, CALL_
            dw fall
            db f_fall2, 0, GOTO
            dw s_fall
; Поединок. Сценарии общие: кадры стражника на guard_look дальше.
s_draw:     db f_ready, 1 | CAREFUL, f_ready, 0, GOTO
            dw s_fight
s_sheathe:  db f_ready, 0, f_ready, 0, GOTO
            dw s_stand
s_fight:    db CALL_
            dw ctl_fight
            db f_fight, 0, GOTO
            dw s_fight
s_advance:  db f_advance1, 1 | CAREFUL, f_advance2, 1 | CAREFUL, GOTO
            dw s_fight
s_retreat:  db CALL_
            dw step_back
            db f_advance2, 0, CALL_
            dw step_back
            db f_advance1, 0, GOTO
            dw s_fight
; Обман: замах, пауза, и только потом настоящий удар.
s_feint:    db f_lunge1, 0, f_lunge1, 0, f_lunge1, 0
            db f_fight, 0, f_fight, 0, f_fight, 0, f_fight, 0, CALL_
            dw wind_up
; Замах стражника виден дольше; style_windup - сколько байтов пропустить.
s_slow:     db f_lunge1, 0, f_lunge1, 0, f_lunge1, 0, f_lunge1, 0
            db f_lunge1, 0, f_lunge1, 0, f_lunge1, 0, f_lunge1, 0
s_strike:   db f_lunge1, 0, f_lunge1, 0, CALL_
            dw thrust
            db f_lunge2, 1 | CAREFUL, f_lunge2, 0, f_fight, 0, GOTO
            dw s_fight
s_parry:    db f_parry, 0, f_parry, 0, f_parry, 0, f_parry, 0, f_parry, 0, f_parry, 0
            db f_parry, 0, f_parry, 0, f_fight, 0, f_fight, 0, GOTO
            dw s_fight
; Удар отбит: несколько шагов без защиты.
s_open:     db f_lunge2, 0, CALL_
            dw step_back
            db f_hurt, 0, f_hurt, 0, f_hurt, 0, f_hurt, 0, f_hurt, 0, f_hurt, 0, f_hurt, 0
            db f_fight, 0, GOTO
            dw s_fight
s_hurt:     db CALL_
            dw step_back
            db f_hurt, 0, CALL_
            dw step_back
            db f_hurt, 0, CALL_
            dw step_back
            db f_hurt, 0, f_fight, 0, GOTO
            dw s_fight
s_watch:    db CALL_
            dw ctl_watch
            db f_ready, 0, GOTO
            dw s_watch
; Стражник падает: кадров полёта у него нет.
s_tumble:   db CALL_
            dw fall
            db f_hurt, 0, GOTO
            dw s_tumble
s_fallen:   db f_die1, 0, f_die2, 0, CALL_
            dw snd_land
s_corpse:   db f_die3, 0, GOTO
            dw s_corpse

; Удар лезвия: упасть, полежать, начать комнату заново.
s_die:      db f_die1, 0, f_die2, 0, CALL_
            dw snd_land
            db f_die3, 0, f_die3, 0, f_die3, 0, CALL_
            dw strike
            db f_die3, 0, f_die3, 0, f_die3, 0, f_die3, 0, f_die3, 0, f_die3, 0, CALL_
            dw restart

s_soft:     db CALL_
            dw snd_land
            db f_crouch2, 0, f_crouch3, 0, GOTO
            dw s_rise
s_heavy:    db CALL_
            dw snd_land
            db f_crouch3, 0
            db f_down, 0, f_down, 0, f_down, 0, f_down, 0, f_down, 0, f_down, 0
            db f_down, 0, f_down, 0, f_down, 0, f_down, 0, f_crouch3, 0, f_crouch3, 0, GOTO
            dw s_rise

; ------------------------------------------------------ управление ---

ctl_stand:
            call floor_here
            jz drop
            call engage
            rc
            call directions
            mov d, a
            ani K_DOWN
            jnz lower
            mov a, d
            ana c
            lxi h, s_turn
            jnz go
            mov a, d
            ani K_UP
            jnz @up
            mov a, d
            ana b
            jz @idle
            mov e, d
            push d
            call at_wall
            pop d
            jz @idle
            mov a, e
            ani K_ACT
            lxi h, s_step
            jnz go
            lxi h, s_start
            jmp go
@idle:
            lda ticks
            ani 18h
            lxi h, s_breath
            jz go
            lxi h, s_idle
            jmp go
@up:
            lda guard_next          ; за дверью ещё стражник: заперто
            ora a
            jnz @jump
            lda lever_x             ; рычаг не тронут: дверь на засове
            ora a
            jz @door
            lxi h, hero_x
            sub m
            adi 3
            cpi 7
            jnc @jump
            lxi h, lever_level
            lda level
            cmp m
            jz pull
            jmp @jump
@door:
            lxi h, door_level       ; у двери?
            lda level
            cmp m
            jnz @jump
            lxi h, door_x
            lda hero_x
            sub m
            cpi 6
            jc win
@jump:
            mov a, d
            ana b
            lxi h, s_leap
            jnz go
            mvi a, K_UP
            call consume
            lda level
            dcr a
            mov d, a
            lxi b, 0FB0Ah           ; от -5, 10 мест
            call ledge
            lxi h, s_hop
            jnz go
            lxi h, s_grab
            jmp go

ctl_low:
            call floor_here
            jz drop
            lda raw
            ani K_DOWN
            rnz
            lxi h, s_rise
            jmp go

ctl_run:
            call floor_here
            jz drop
            call engage
            rc
            call at_wall
            lxi h, s_wall
            jz go
            call directions
            mov d, a
            ana c
            lxi h, s_back
            jnz go
            mov a, d
            ana b
            lxi h, s_stop
            jz go
            mov a, d
            ani K_DOWN
            lxi h, s_slide
            jnz go
            mov a, d
            ani K_UP
            rz
; Прыжок с разбега. Перед близким краем герой сам добегает до него.
            call edge_distance
            cpi 9
            jz @now
            cpi 3
            rnc
@now:
            lxi h, s_long
            jmp go

ctl_hang:
            lda level               ; край ещё цел?
            dcr a
            mov d, a
            lda dir
            mov e, a
            lda hero_x
            add e
            add e
            call tile_at
            jz drop_with
            lda raw
            ani K_UP
            lxi h, s_climb
            jnz go
            lda keys
            ani K_DOWN
            rz
            mvi a, K_DOWN
            call consume
            call floor_here
            lxi h, s_soft
            jnz go
            xra a
            jmp drop_with

; Вниз: повиснуть на близком крае, иначе присесть.
lower:
            lda level               ; под нижним ярусом только шипы
            cpi 2
            lxi h, s_crouch
            jz go
            call @try
            jz @found
            call flip
            call @try
            jz @found
            call flip
            lxi h, s_crouch
            jmp go
@found:
            lda target
            sta hero_x
            lxi h, level
            inr m
            lda hero_y
            adi storey
            sta hero_y
            mvi a, K_DOWN
            call consume
            lxi h, s_lower
            jmp go
@try:
            lda level
            mov d, a
            lxi b, 0FB04h           ; от -5, 4 места
            jmp ledge

; ------------------------------------------------------- поединок ---

; Стражник ходит теми же сценариями: на время шага он становится героем.
step_guard:
            lda guard_x
            ora a
            rz
            call reserve
            call swap
            call support
            call step_hero
swap:
            lxi h, actor
            lxi d, foe
            mvi b, actor_len
@byte:
            ldax d
            mov c, m
            mov m, a
            mov a, c
            stax d
            inx h
            inx d
            dcr b
            jnz @byte
            ret

; A = расстояние до живого противника на том же ярусе, иначе 255.
distance:
            lda foe_dead
            ora a
            jnz @none
            lda level
            mov b, a
            lda foe_level
            cmp b
            jnz @none
            lda foe_x
            lxi h, hero_x
            sub m
            rnc
            cma
            inr a
            ret
@none:
            mvi a, 255
            ret

face:
            lda foe_x
            lxi h, hero_x
            cmp m
            rz
            mvi a, 1
            jnc @set
            mvi a, 0FFh
@set:
            sta dir
            ret

; CF, если стражник близко и герой обнажил меч.
engage:
            call distance
            cpi 18
            rnc
            call face
            lxi h, text_fight
            call put_text
            lxi h, s_draw
            shld script
            stc
            ret

; CF, если шаг в столбец L ведёт вплотную к противнику.
blocked:
            push b
            push h
            call distance
            pop h
            cpi 255
            jz @free
            mov b, a
            lda foe_x
            sub l
            jnc @plus
            cma
            inr a
@plus:
            cmp b                   ; дальше, чем было: можно
            jnc @free
            cpi 7
            pop b
            ret
@free:
            ora a
            pop b
            ret

step_back:
            call flip
            mvi a, 1 | CAREFUL
            call move
            jmp flip

; Остриё дошло до противника.
thrust:
            call distance
            cpi reach
            rnc
            lda level
            mov d, a
            lda foe_x
            call tile_at
            rz                      ; он в воздухе
            lda foe_look
            mov b, a
            lda foe_frame
            sub b
            cpi f_parry
            jz @parried
            mvi a, 90
            mvi b, 6
            call tone
            lxi h, foe_lives
            dcr m
            lxi h, s_hurt
            jnz @hit
            mvi a, 1
            sta foe_dead
            lxi h, s_die
            lda foe_look
            ora a
            jz @hit
            lxi h, s_fallen
@hit:
            shld foe_script
            ret
@parried:
            mvi a, 9                ; звон клинков
            mvi b, 24
            call tone
            lxi h, s_fight          ; отбивший сразу свободен
            shld foe_script
            lxi h, s_open
            jmp go

ctl_fight:
            call distance
            cpi 26
            jnc @over
            mov e, a
            call face
            lda look
            ora a
            jnz think
            call directions
            mov d, a
            ani K_ACT
            jnz @strike
            mov a, d
            ani K_UP
            jnz @parry
            mov a, d
            ana b
            lxi h, s_advance
            jnz go
            mov a, d
            ana c
            lxi h, s_retreat
            jnz go
            ret
@strike:
            call consume
            lxi h, s_strike
            jmp go
@parry:
            call consume
            lxi h, s_parry
            jmp go
@over:
            lda look
            ora a
            lxi h, s_watch
            jnz go
            lhld room_name
            call put_text
            lxi h, s_sheathe
            jmp go

ctl_watch:
            call distance
            cpi 22
            rnc
            call face
            lxi h, s_fight
            jmp go

; Ход стражника, E - расстояние. D - случайное число.
reach       equ 12                  ; выпад достаёт ближе этого

; Повадки стражников, по 8 байт: жизни, сколько байтов замаха пропустить,
; как часто бьёт, защищается (плюс настороженность), отвечает на промах,
; подходит, обманывает - из 256.
styles:
            db 3, 6, 34, 70, 130, 150, 0, 0     ; 0 стражник
            db 2, 0, 24, 25, 60, 110, 0, 0      ; 1 новобранец
            db 3, 6, 30, 140, 190, 170, 0, 0    ; 2 дуэлянт
            db 4, 6, 36, 110, 170, 170, 0, 0    ; 3 под маятником
            db 3, 2, 40, 90, 130, 150, 140, 0   ; 4 хитрец
            db 5, 2, 40, 90, 170, 160, 80, 0   ; 5 капитан
style_len   equ 8
think:
            call random
            mov d, a
            lxi h, wary
            mov a, m
            ora a
            jz @calm
            dcr m
@calm:
            lda foe_frame
            cpi f_hurt
            jz @riposte
            cpi f_lunge1
            jz @guard
            mov a, e
            cpi reach
            jnc @closer
            cpi 8
            jc @away
            lda wary                ; герой рубит без разбора: ждать ошибки
            cpi 60
            mov a, d
            jnc @wait
            lxi h, style_attack     ; 34 - в среднем раз в полсекунды
            cmp m
            jnc @wait
            call random
            lxi h, style_feint
            cmp m
            lxi h, s_feint
            jc go
            jmp wind_up
@wait:
            cpi 60
            lxi h, s_advance
            jc go
            cpi 76
            rnc
@away:
            lxi h, s_retreat
            jmp go
@riposte:                           ; герой открыт
            mov a, e
            cpi reach
            jnc @closer
            mov a, d
            lxi h, style_riposte
            cmp m
            rnc
            lxi h, s_strike
            jmp go
@guard:                             ; герой замахнулся
            lda wary
            mov b, a
            adi 30
            cpi 150
            jnc @most
            sta wary
@most:
            lda style_parry
            add b
            jc @parry
            cmp d
            rc
@parry:
            lxi h, s_parry
            jmp go
@closer:
            mov a, d
            lxi h, style_closer
            cmp m
            rnc
            lda dir
            ora a
            lxi h, s_advance
            jp go
            push h
            lxi h, guard_min
            lda hero_x
            cmp m
            pop h
            jnc go
            ret

wind_up:
            lda style_windup
            mov e, a
            mvi d, 0
            lxi h, s_slow
            dad d
            jmp go

; Случайный байт. Нажатия героя подмешиваются в main_loop.
random:
            push h
            lhld seed
            mov a, h
            rrc
            mov a, l
            rar
            mov c, a
            mov a, h
            ral
            xra c
            mov l, a
            mov a, h
            add a
            add a
            xra l
            adi 1Dh
            mov h, a
            shld seed
            pop h
            ret

; Жизни героя слева, стражника справа, в нижней строке; строка целиком - на
; экран.
show_lives:
            lxi h, line_dirty       ; изменилась? показать в обоих буферах
            lda lives
            mov b, a
            lda foe_lives
            add a
            add a
            add b
            mov b, a
            lda line_shown
            cmp b
            mov a, b
            sta line_shown
            jz @same
            mvi m, 2
@same:
            mov a, m
            ora a
            rz
            dcr m
            lxi h, backdrop + 35 * row_len + 1
            lda lives
            call @marks
            lxi h, backdrop + 35 * row_len + 73
            lda foe_lives
            call @marks
            lxi d, 35 * row_len
            lhld back
            dad d
            lxi d, backdrop + 35 * row_len
            mvi b, row_len
@copy:
            ldax d
            mov m, a
            inx d
            inx h
            dcr b
            jnz @copy
            ret
@marks:
            mvi b, 5
@mark:
            ora a
            mvi m, 0
            jz @next
            mvi m, 9
            dcr a
@next:
            inx h
            dcr b
            jnz @mark
            ret

; ------------------------------------------------------- движение ---

flip:
            lda dir
            cma
            inr a
            sta dir
            ret

caught:
            lda target
            sta hero_x
            jmp snd_step

climbed:
            lda dir
            mov b, a
            lda hero_x
            add b
            add b
            add b
            sta hero_x
            lxi h, level
            dcr m
            lda hero_y
            sui storey
            sta hero_y
            mvi a, K_UP
            jmp consume

; К target, не больше двух клеток за шаг.
slide:
            call @one
@one:
            lxi h, hero_x
            lda target
            cmp m
            rz
            jc @less
            inr m
            ret
@less:
            dcr m
            ret

; Конец прыжка: пол может начаться на две клетки дальше.
landing:
            mvi a, K_UP             ; одно нажатие - один прыжок
            call consume
            mvi b, 3
@look:
            push b
            call floor_here
            pop b
            jnz snd_land
            dcr b
            jz drop
            push b
            mvi a, 1
            call move
            pop b
            jmp @look

; Падение с ходу и отвесное.
drop:
            mvi a, 1
drop_with:
            sta drift
            lda level
            cpi 2
            jz spiked
            xra a
            sta fallen
            sta fall_index
            lda look
            ora a
            lxi h, s_fall
            jz go
            lxi h, s_tumble
            jmp go

; Под бойцом или телом мог обвалиться пол. Стражник падения не переживёт.
support:
            lda look
            mov b, a
            lda frame
            sub b
            cpi f_fight             ; остальные сценарии следят за полом сами
            rc
            lda fallen
            ora a
            rnz
            lda level
            cpi 2
            jnz @check
            lda dead                ; уже на шипах
            ora a
            rnz
@check:
            call floor_here
            rnz
            lda look
            ora a
            jz @falls
            mvi a, 1
            sta dead
@falls:
            xra a
            jmp drop_with

; Конец бойца: герой начнёт комнату заново, стражник останется лежать.
die:
            lxi h, s_die
            lda look
            ora a
            jz go
            xra a
            sta lives
            lxi h, s_fallen
            jmp go

fall_table: db 1, 2, 4, 4, 5, 6     ; по 11 на ярус

fall:
            lxi h, fall_index
            mov e, m
            inr m
            mvi d, 0
            lxi h, fall_table
            dad d
            mov b, m
            lda hero_y
            add b
            sta hero_y
            lda fallen
            add b
            sta fallen
            cpi storey
            jz @floor
            cpi 5
            jc @drift
            lda dead
            ora a
            jnz @drift
            lda raw                 ; хвататься?
            mov e, a
            call directions
            mov a, b
            ori K_UP | K_ACT
            ana e
            jz @drift
            lda level
            mov d, a
            lxi b, 0FE05h           ; от -2, 5 мест
            call ledge
            jnz @drift
            lda fallen              ; повис: место героя - ярусом ниже края
            mov b, a
            lda hero_y
            sub b
            adi storey
            sta hero_y
            xra a                   ; больше не падает
            sta fallen
            lxi h, level
            inr m
            lxi h, s_catch
            jmp go
@drift:
            lda drift
            ora a
            rz
            lda level               ; не влетать в торец пола
            mov d, a
            lda dir
            mov e, a
            lda hero_x
            add e
            add e
            call tile_at
            rnz
            mvi a, 1
            jmp move
@floor:
            xra a
            sta fallen
            lxi h, level
            inr m
            call floor_here
            jnz fall_land
            lda level
            cpi 2
            rnz
; Внизу вместо пола шипы.
spiked:
            mvi a, 1
            sta dead
            mvi a, first_floor + storey * 2
            sta hero_y
            jmp die
fall_land:
            lda dead
            ora a
            jnz die
            lda fall_index
            cpi 5
            lxi h, s_soft
            jc go
            lxi h, s_heavy
            jmp go

; ------------------------------------------------------- заставка ---

title_floor equ 30
; Рисует прямо на видимый экран: между долями мелодии успевает только
; маятник и одна из шестерён.
title:
            call clear_vars
            call clear_backdrop
            lxi h, backdrop + row_len + 3
            mvi a, f_logo
            call draw_opaque
            lxi h, backdrop + 12 * row_len + 38
            mvi a, f_pivot
            call draw_opaque
            lxi h, backdrop + title_floor * row_len
            mvi b, 13
@floor:
            push b
            push h
            mvi a, f_slab
            call draw_opaque
            pop h
            lxi d, 6
            dad d
            pop b
            dcr b
            jnz @floor
            lxi h, backdrop         ; герой и стражник - часть фона
            shld back
            lxi h, title_floor * 256 + 20
            shld object_x
            mvi a, 1
            sta object_dir
            mvi a, f_fight
            lxi h, hero_rect
            call draw_object
            lxi h, title_floor * 256 + 58
            shld object_x
            mvi a, 0FFh
            sta object_dir
            mvi a, f_g_ready
            lxi h, hero_rect
            call draw_object
            lxi h, text_start
            lxi d, backdrop + 32 * row_len + 31
            call print
            lxi h, text_keys
            lxi d, backdrop + 34 * row_len + 9
            call print
            lxi h, 12 * 256 + 39
            shld blade_0
            lxi h, 13 * row_len + 3
            shld gear0_at
            lxi h, 14 * row_len + 67
            shld gear1_at
            call copy_all
            lxi h, buf_a
            shld front
            shld back
            call setup_video
@tune:
            lxi h, tune_title
@slice:
            mov a, m
            ora a
            jz @tune
            call play_slice
            push h
            lxi h, seed
            inr m
            lxi h, ticks
            inr m
            lxi h, blade_rect_0     ; буфер один: стереть нарисованное сейчас
            call restore
            lxi h, blade_rect_0
            call restore
            call turn_gears
            call copy_gears
            call draw_blades
            pop h
            call space
            jc @slice
            ret

; NC, если нажат пробел. АР2 - выход.
space:
            mvi a, 0FEh
            sta kbd_cols
            lda kbd_rows
            ani 4
            jz exit
            mvi a, 7Fh
            sta kbd_cols
            lda kbd_rows
            ral
            ret

; Строка HL (до нуля) по адресу DE.
print:
            mov a, m
            ora a
            rz
            stax d
            inx h
            inx d
            jmp print

; ---------------------------------------------------------- музыка ---

; Одна доля мелодии, запись по адресу HL из build.ts: период верхнего голоса,
; полупериод нижнего, число этих полупериодов, ширина импульсов (верхний
; голос в старших битах). Голоса - короткие импульсы, поэтому не мешают друг
; другу; круг без импульсов занимает 40 тактов.
play_slice:
            mov d, m
            inx h
            mov e, m
            inx h
            mov b, m
            inx h
            mov a, m
            inx h
            push h
            mov c, a
            ani 0Fh
            sta @low + 1
            mov a, c
            rrc
            rrc
            rrc
            rrc
            ani 0Fh
            sta @high + 1
            mov h, b
            mov b, d
            mov c, e
@loop:
            dcr b
            jz @upper
@next:
            dcr c
            jz @lower
            jmp @loop
@upper:
            ei
            mov b, d
@high:      mvi a, 0
@wide:
            dcr a
            jnz @wide
            di
            jmp @next
@lower:
            mov c, e
            dcr h
            jz @end
            mov a, h
            ani 1
            jnz @loop
            ei
@low:       mvi a, 0
@wide2:
            dcr a
            jnz @wide2
            di
            jmp @loop
@end:
            pop h
            ret

; Мелодия HL до нуля.
play_tune:
            mov a, m
            ora a
            rz
            call play_slice
            jmp play_tune

; --------------------------------------------------------- маятник ---

; A = кадр маятника 0-8, B = сторона (1 вправо, -1 влево).
pendulum:
            mvi b, 1
            lda blade_phase
            mov c, a
            lda ticks
            add c
            ani 10h
            jz @right
            mvi b, 0FFh
@right:
            lda ticks
            ani 0Fh
            cpi 9
            rc
            cma                     ; 16 - A
            adi 17
            ret

; Второй маятник качается навстречу первому.
draw_blades:
            lhld blade_0
            shld pendulum_x
            xra a
            sta blade_phase
            lxi h, blade_rect_0
            shld pendulum_rect
            call draw_pendulum
            lhld blade_1
            shld pendulum_x
            mvi a, 16
            sta blade_phase
            lxi h, blade_rect_1
            shld pendulum_rect
draw_pendulum:
            lda pendulum_x
            ora a
            rz
            lda pendulum_row
            ora a
            jm draw_weight
            call pendulum
            adi f_pendulum0
            mov c, a
            mov a, b
            sta object_dir
            lhld pendulum_x         ; и pendulum_row
            shld object_x
            mov a, c
            lhld pendulum_rect
            jmp draw_object

; Попал ли маятник по только что нарисованному герою. Руки не в счёт.
check_blades:
            lhld blade_0
            shld pendulum_x
            xra a
            sta blade_phase
            lda side_0
            sta blade_side
            call check_blade
            lda blade_side
            sta side_0
            lhld blade_1
            shld pendulum_x
            mvi a, 16
            sta blade_phase
            lda side_1
            sta blade_side
            call check_blade
            lda blade_side
            sta side_1
            ret
check_blade:
            lda pendulum_x
            ora a
            rz
            lda dead
            ora a
            rnz
            lda pendulum_row
            ora a
            jm check_weight
            call pendulum
            mov e, a
            add a
            add e
            mov e, a
            mvi d, 0
            lxi h, blade_table
            dad d
            shld blade_entry
            mov a, b
            ora a
            mov a, m
            jp @right
            cma
            inr a
@right:
            lxi h, pendulum_x
            add m
            mov c, a
            lda hero_x
            sub c
            mov c, a                ; герой справа (+) или слева (-)
            lda blade_side
            mov b, a
            mov a, c
            sta blade_side
            inr a                   ; ближе двух клеток
            cpi 3
            jc @near
            mov a, b                ; или разминулись между шагами
            ora a
            rz
            mov a, c
            xra b
            rp
@near:
            lhld blade_entry
            lda pendulum_row
            inx h
            add m
            mov b, a                ; строки лезвия B..C
            inx h
            lda pendulum_row
            add m
            mov c, a
            lda object_top
            mov d, a
            mov a, c
            cmp d
            rc
            lda rect_h
            add d
            dcr a
            cmp b
            rc
; Герой убит. Если под ногами пусто, тело сначала падает.
killed:
            mvi a, 1
            sta dead
            call snd_land
            lda frame
            cpi f_hang1
            jc @floor
            cpi f_climb7 + 1
            jnc @floor
            lxi h, level            ; висел: место героя - ярусом выше
            dcr m
            lda hero_y
            sui storey
            sta hero_y
@floor:
            xra a
            sta drift
            lda fallen
            ora a
            rnz                     ; уже падает
            call floor_here
            jnz die
            xra a
            jmp drop_with

; ------------------------------------------------------------ гири ---

; Гиря занимает место маятника: бит 7 строки подвеса, в младших - ярус.
; Высота над полом по шагам: удар вместе с тиком часов, медленный подъём.
weight_table:
            db 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8
            db 9, 10, 11, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 11, 8, 4

; A = высота гири, сдвинутой на C шагов, E = шаг. HL портит.
weight_height:
            lda ticks
            add c
            ani 1Fh
            mov e, a
            mvi d, 0
            lxi h, weight_table
            dad d
            mov a, m
            ret

draw_weight:
            lda blade_phase
            mov c, a
            call weight_height
            mov c, a
            mov a, e
            ora a
            jnz @quiet
            push b
            mvi a, 150
            mvi b, 2
            call tone
            pop b
@quiet:
            lda pendulum_row
            ani 3
            call floor_row
            sub c
            sui 3
            sta object_y
            lda pendulum_x
            sui 3
            sta object_x
            mvi a, 1
            sta object_dir
            mvi a, f_weight
            lhld pendulum_rect
            jmp draw_object

; Гиря бьёт, только когда падает: под стоящую не войти, см. weighed.
check_weight:
            ani 3
            lxi h, level
            cmp m
            rnz
            lda pendulum_x
            lxi h, hero_x
            sub m
            adi 3
            cpi 7
            rnc
            lda blade_phase
            mov c, a
            call weight_height
            mov a, e
            ora a
            jz killed
            cpi 31
            jz killed
            ret

; CF, если в столбце L героя остановит опущенная гиря.
weighed:
            push b
            push h
            mov b, l
            lhld blade_0
            mvi c, 0
            call @one
            jc @out
            lhld blade_1
            mvi c, 16
            call @one
@out:
            pop h
            pop b
            ret
@one:
            mov a, h
            ora a
            rp
            ani 3
            mov e, a
            lda level
            cmp e
            jnz @free
            push h
            call weight_height
            pop h
            cpi 10                  ; выше головы
            jnc @free
            lda hero_x
            call @away
            mov e, a
            mov a, b
            call @away
            cmp e                   ; отойти можно
            jnc @free
            cpi 5
            ret
@free:
            ora a
            ret
@away:
            sub l
            rnc
            cma
            inr a
            ret

; ---------------------------------------------------------- рычаги ---

pull:
            mvi a, K_UP
            call consume
            lda lever_x
            sui 2
            mov c, a
            xra a
            sta lever_x
            lda level
            call floor_row
            sui 3
            lxi d, 0
            call cell_addr
            shld flask_rect
            shld flask_rect + 4
            xchg
            lxi h, 304h
            shld flask_rect + 2
            shld flask_rect + 6
            lxi h, backdrop
            dad d
            mvi a, f_lever_down
            call draw_opaque
            mvi a, 150              ; лязг
            mvi b, 6
            call tone
            mvi a, 30
            mvi b, 12
            call tone
            lda room
            cpi room_count - 1
            jz @stop
            lda door_x              ; засов отошёл
            mov c, a
            lda door_level
            call floor_row
            sui 9
            lxi d, 0
            call cell_addr
            shld door_rect
            shld door_rect + 4
            xchg
            lxi h, 906h
            shld door_rect + 2
            shld door_rect + 6
            lxi h, backdrop
            dad d
            mvi a, f_door
            call draw_opaque
@pose:
            lxi h, s_lever
            jmp go
; Последний рычаг останавливает часы.
@stop:
            mvi a, 1
            sta finished
            xra a
            sta room
            lxi h, text_end
            call put_text
            jmp @pose

; Время встало: картинка замирает, часы бьют и умолкают.
the_end:
            mvi d, 118
            call chime
            mvi d, 148
            call chime
            mvi d, 178
            call chime
            mvi d, 236
            call chime
            lxi h, tune_end
            call play_tune
@wait:
            call space
            jc @wait
            jmp start

strike:
            mvi e, 3
@ring:
            mvi b, 200
            mvi a, 60
            call tone
            dcr e
            jnz @ring
            ret

; ---------------------------------------------------------- карта ---

; A = плитка в столбце A яруса D: 0 пусто, 1 пол, 2 стена. Z, если пусто.
tile_at:
            push h
            push b
            mov b, a
            sta probe
            mov a, d
            cpi 3
            jnc @none
            mov c, a
            add a
            add c
            add a
            add a
            add c
            mov c, a
            mov a, b
@column:
            sui 6
            jc @found
            inr c
            jmp @column
@found:
            mvi b, 0
            lxi h, map
            dad b
            mov a, m
            ora a
            jnz @got
            call on_carriage
@got:
            pop b
            pop h
            ret
@none:
            xra a
            pop b
            pop h
            ret

; A = 1 и NZ, если столбец probe яруса D стоит на каретке. Портит HL.
on_carriage:
            lxi h, carriage_x
            mov a, m
            ora a
            rz
            lda carriage_level
            cmp d
            jnz @no
            lda probe
            sub m
            cpi 6
            jnc @no
            mvi a, 1
            ora a
            ret
@no:
            xra a
            ret

; Каретка ходит между двумя столбцами и везёт героя, который стоит на ней
; или висит на её краю.
carriage_stop equ 12
move_carriage:
            lda carriage_x
            ora a
            rz
            lxi h, carriage_wait
            mov a, m
            ora a
            jz @moves
            dcr m
            ret
@moves:
            lda carriage_dir
            ora a
            jnz @known
            inr a
            sta carriage_dir
@known:
            mov c, a
            call rides
            jz @alone
            lda hero_x
            add c
            sta hero_x
@alone:
            lda target_rides
            ora a
            jz @fixed
            lda target
            add c
            sta target
@fixed:
            lxi h, carriage_x
            mov a, m
            add c
            mov m, a
            mov b, a
            lda carriage_min
            cmp b
            jz @turn
            lda carriage_max
            cmp b
            rnz
@turn:
            mov a, c
            cma
            inr a
            sta carriage_dir
            mvi a, carriage_stop
            sta carriage_wait
            mvi b, 2
            mvi a, 60
            jmp tone

; NZ, если героя везёт каретка. BC сохраняет.
rides:
            lda level
            mov d, a
            lda hero_x
            mov e, a
            lda frame
            cpi f_hang1
            jc @probe
            cpi f_climb7 + 1
            jc @hangs
            cpi f_down              ; прыжок и падение
            jnc @probe
            xra a
            ret
@hangs:
            dcr d
            lda dir
            add a
            add e
            mov e, a
@probe:
            mov a, e
            call tile_at            ; заодно probe
            mov a, e
            sta probe
            jmp on_carriage

draw_carriage:
            lhld carriage_x         ; и carriage_level
            mov a, l
            ora a
            rz
            sta object_x
            mov a, h
            push b
            call floor_row
            pop b
            sta object_y
            mvi a, 1
            sta object_dir
            mvi a, f_carriage
            lxi h, carriage_rect
            jmp draw_object

floor_here:
            lda level
            mov d, a
            lda hero_x
            jmp tile_at

; Z, если перед героем стена.
at_wall:
            push b
            lda level
            mov d, a
            lda dir
            mov b, a
            lda hero_x
            add b
            add b
            add b
            add b
            pop b
            call tile_at
            cpi 2
            ret

; A = сколько клеток пола впереди, не больше 9.
edge_distance:
            lda level
            mov d, a
            lda dir
            mov e, a
            lda hero_x
            mov l, a
            mvi b, 0
@next:
            mov a, l
            add e
            mov l, a
            call tile_at
            mov a, b
            rz
            inr b
            mov a, b
            cpi 9
            jnz @next
            ret

; Ищет место, где герой может висеть лицом к краю пола яруса D: от B клеток
; вперёд, C мест подряд. Z и target, если нашлось.
ledge:
            lda dir
            mov e, a
            ora a
            mov a, b
            jp @ahead
            cma
            inr a
@ahead:
            mov b, a
            lda hero_x
            add b
            mov l, a
@place:
            mov a, l
            call tile_at
            jnz @next
            mov a, l
            add e
            call tile_at
            jnz @next
            mov a, l
            add e
            add e
            call tile_at
            jz @next
            cpi 2                   ; стена - не карниз
            jnz @found
@next:
            mov a, l
            add e
            mov l, a
            dcr c
            jnz @place
            inr c                   ; NZ
            ret
@found:
            mov a, l
            sta target
            add e
            add e
            sta probe
            call on_carriage
            sta target_rides
            xra a
            ret

; ------------------------------------------------------- картинка ---

; HL = адрес клетки: строка A, столбец C, в буфере DE.
cell_addr:
            mov l, a
            mvi h, 0
            dad h
            push d
            lxi d, row_table
            dad d
            mov a, m
            inx h
            mov h, m
            mov l, a
            mvi b, 0
            dad b
            pop d
            dad d
            ret

draw_guard:
            lda guard_x
            ora a
            rz
            lhld foe_x
            shld object_x
            lda foe_dir
            sta object_dir
            lda foe_frame
            lxi h, guard_rect
            jmp draw_object

draw_hero:
            lhld hero_x
            shld object_x
            lda dir
            sta object_dir
            lda frame
            lxi h, hero_rect
; Кадр A в точке object_x, object_y, лицом в object_dir. HL - запись о том,
; где предмет нарисован: сейчас и шагом раньше.
draw_object:
            shld @slot + 1
            call frame_addr
            mov b, m                ; x
            inx h
            lda object_y
            add m
            sta object_top
            sta @row + 1
            inx h
            mov a, m                ; ширина до чётной
            inr a
            ani 0FEh
            sta rect_w
            rrc
            sta draw_bytes + 1
            inx h
            mov a, m
            sta rect_h
            sta draw_rows
            inx h
            push h
            lda object_dir
            ora a
            jm @left
            lda object_x
            add b
            mov c, a                ; левый столбец
            sta @column + 1
            mvi a, LOW(chars)
            mvi b, 23h              ; inx h
            jmp @set
@left:
            lda object_x
            sub b
            sta @column + 1
            mov c, a
            lda rect_w
            mov b, a
            mov a, c
            sub b
            inr a
            mov c, a
            mvi a, LOW(chars) + 16
            mvi b, 2Bh              ; dcx h
@set:
            sta draw_table_1 + 1
            sta draw_table_2 + 1
            mov a, b
            sta draw_step_1
            sta draw_step_2
            sta draw_step_3
            sta draw_step_4
            lxi h, draw_empty
            shld draw_skip + 1
            mvi a, 0B6h             ; ora m
            sta draw_mix_1
            sta draw_mix_2
@row:       mvi a, 0
            push psw
            lxi d, 0
            call cell_addr
            xchg
@slot:      lxi h, 0
            mov m, e
            inx h
            mov m, d
            inx h
            lda rect_w
            mov m, a
            inx h
            lda rect_h
            mov m, a
            pop psw
@column:    mvi c, 0
            lhld back
            xchg
            call cell_addr
            pop d
; Рисует draw_rows строк кадра DE с адреса HL.
draw_cells:
draw_row:
            push h
draw_bytes: mvi a, 0
            add e
            sta draw_end + 1
            mvi b, HIGH(chars)
draw_byte:
            ldax d
            ora a
draw_skip:  jz draw_empty
draw_full:
            rrc
            rrc
            rrc
            rrc
            ani 0Fh
draw_table_1: ori 0
            mov c, a
            ldax b
draw_mix_1: ora m
            mov m, a
draw_step_1: inx h
            ldax d
            inx d
            ani 0Fh
draw_table_2: ori 0
            mov c, a
            ldax b
draw_mix_2: ora m
            mov m, a
draw_step_2: inx h
            mov a, e
draw_end:   cpi 0
            jnz draw_byte
draw_next:
            pop h
            lxi b, row_len
            dad b
            lda draw_rows
            dcr a
            sta draw_rows
            jnz draw_row
            ret
; Две пустые клетки спрайта.
draw_empty:
draw_step_3: inx h
draw_step_4: inx h
            inx d
            lda draw_end + 1
            cmp e
            jnz draw_byte
            jmp draw_next

; HL = кадр A.
frame_addr:
            mov l, a
            mvi h, 0
            dad h
            lxi d, frame_table
            dad d
            mov e, m
            inx h
            mov d, m
            xchg
            ret

; На каждом шаге поворачивается одна из шестерён, на фоне.
turn_gears:
            lda ticks
            mov b, a
            rrc
            ani gear_phases - 1
            mov c, a
            mov a, b
            rrc
            lhld gear0_at
            mvi a, f_gear0_0
            jnc @draw
            lhld gear1_at
            mvi a, f_gear1_0
@draw:
            add c
            mov b, a
            mov a, h
            ora l
            rz
            lxi d, backdrop
            dad d
            mov a, b
; Рисует кадр A с адреса HL поверх того, что там есть.
draw_opaque:
            push h
            call frame_addr
            inx h
            inx h
            mov a, m
            rrc
            sta draw_bytes + 1
            inx h
            mov a, m
            sta draw_rows
            inx h
            mvi a, LOW(chars)
            sta draw_table_1 + 1
            sta draw_table_2 + 1
            mvi a, 23h
            sta draw_step_1
            sta draw_step_2
            sta draw_step_3
            sta draw_step_4
            xra a                   ; nop: поверх старого
            sta draw_mix_1
            sta draw_mix_2
            xchg
            lxi h, draw_full
            shld draw_skip + 1
            pop h
            jmp draw_cells

copy_gears:
            lhld gear0_at
            mov a, h
            ora l
            rz
            lxi b, gear0_size
            call copy_rect
            lhld gear1_at
            lxi b, gear1_size
            jmp copy_rect

; Стирает предмет HL, нарисованный в этом буфере два шага назад, и
; запоминает, где он нарисован в другом.
restore:
            push h
            lxi d, 4
            dad d
            mov e, m
            inx h
            mov d, m
            inx h
            mov c, m
            inx h
            mov b, m
            xthl                    ; начало записи, на стеке - её конец
            push d
            push b
            mov e, m
            inx h
            mov d, m
            inx h
            mov c, m
            inx h
            mov b, m
            pop h                   ; BC старого
            shld @size + 1
            pop h
            shld @at + 1
            pop h
            mov m, b
            dcx h
            mov m, c
            dcx h
            mov m, d
            dcx h
            mov m, e
@at:        lxi h, 0
@size:      lxi b, 0
; Копирует B строк по C клеток (до 16) с фона на экран, HL - смещение.
copy_rect:
            mov a, c
            ora a
            rz
            push h
            add a
            add a
            mov e, a                ; 4 байта команд на клетку
            mvi a, LOW(copy_end)
            sub e
            mov l, a
            mvi a, HIGH(copy_end)
            sbi 0
            mov h, a
            shld copy_row + 1
            mvi a, row_len
            sub c
            sta copy_end + 1
            mov a, b
            sta copy_count + 1
            pop h
            push h
            lxi d, backdrop
            dad d
            xchg
            pop b
            lhld back
            dad b                   ; DE - фон, HL - экран
copy_row:   jmp copy_end
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
            ldax d / mov m, a / inx d / inx h
copy_end:   lxi b, 0
            dad b
            xchg
            dad b
            xchg
copy_count: mvi a, 0
            dcr a
            sta copy_count + 1
            jnz copy_row
            ret

; --------------------------------------------------------- комната ---

; Читает описание комнаты room и рисует её на фоне.
load_room:
            call clear_backdrop
            lda room
            add a
            mov e, a
            mvi d, 0
            lxi h, room_table
            dad d
            mov e, m
            inx h
            mov d, m
            lxi h, map
            mvi a, 3                ; по 4 байта на ярус, по 2 бита на плитку
@row:
            sta tile_level
            mvi b, 13
@bits:
            mov a, b
            ani 3
            cpi 1
            jnz @same
            ldax d
            inx d
            mov c, a
@same:
            mov a, c
            rlc
            rlc
            mov c, a
            ani 3
            mov m, a
            inx h
            dcr b
            jnz @bits
            lda tile_level
            dcr a
            jnz @row
            lxi h, room_vars
            mvi b, room_vars_len
@params:
            ldax d
            mov m, a
            inx d
            inx h
            dcr b
            jnz @params
            push d
            call draw_tiles
            pop h
@things:
            mov a, m
            inx h
            cpi 0FFh
            jz @name
            mov e, m
            inx h
            mov d, m
            inx h
            push h
            xchg
            call draw_opaque
            pop h
            jmp @things
@name:
            lhld room_name
            jmp put_text

draw_tiles:
            lxi h, map
            shld map_at
            lxi h, backdrop + 2 * row_len
            shld cell_at
            xra a
            sta tile_level
@level:
            xra a
            sta tile_column
@tile:
            call draw_tile
            lhld map_at
            inx h
            shld map_at
            lhld cell_at
            lxi d, 6
            dad d
            shld cell_at
            lxi h, tile_column
            inr m
            mov a, m
            cpi 13
            jnz @tile
            lhld cell_at
            lxi d, (storey - 1) * row_len
            dad d
            shld cell_at
            lxi h, tile_level
            inr m
            mov a, m
            cpi 3
            jnz @level
            ret

; HL = место плитки + DE.
at_cell:
            lhld cell_at
            dad d
            ret

draw_tile:
            lhld map_at
            mov a, m
            cpi 2
            jz draw_wall
            lda tile_column         ; кое-где видны кирпичи
            mov b, a
            add a
            add a
            add b
            mov b, a
            lda tile_level
            add b
            add b
            mov b, a
            lda room
            add b
            ani 3
            jz @floor
            adi f_brick1 - 1
            lxi d, 2 * row_len
            push psw
            call at_cell
            pop psw
            call draw_opaque
@floor:
            lhld map_at
            mov a, m
            mvi b, f_slab
            cpi 1
            jz @slab
            mvi b, f_crumb1
            cpi 3
            jz @slab
            lda tile_level
            cpi 2
            rnz
            lxi d, (storey - 2) * row_len
            call at_cell
            mvi a, f_spikes
            jmp draw_opaque
@slab:
            lda tile_level
            cpi 2
            jz @last
            push b
            lhld map_at             ; подпорки по краям
            dcx h
            mov a, m
            ora a
            lxi d, storey * row_len
            mvi a, f_bracket_l
            cz @bracket
            lhld map_at
            inx h
            mov a, m
            ora a
            lxi d, storey * row_len + 4
            mvi a, f_bracket_r
            cz @bracket
            pop b
@last:
            lxi d, (storey - 1) * row_len
            call at_cell
            mov a, b
            jmp draw_opaque
@bracket:
            push psw
            call at_cell
            pop psw
            jmp draw_opaque

draw_wall:
            lda tile_level
            ora a
            lxi d, (-2 * row_len) & 0FFFFh  ; над верхним ярусом ещё две строки
            cz @stamp
            lxi d, 0
            call @stamp
            lda tile_column         ; светлый край со стороны комнаты
            cpi 12
            jz @left
            lhld map_at
            inx h
            mov a, m
            cpi 2
            lxi d, 5
            mvi c, 6
            cnz @edge
@left:
            lda tile_column
            ora a
            rz
            lhld map_at
            dcx h
            mov a, m
            cpi 2
            lxi d, 0
            mvi c, 11h
            cnz @edge
            ret
@stamp:
            call at_cell
            mvi a, f_wall
            jmp draw_opaque
@edge:
            call at_cell
            mvi b, storey
            lda tile_level
            ora a
            jnz @dots
            lxi d, (-2 * row_len) & 0FFFFh
            dad d
            mvi b, storey + 2
@dots:
            lxi d, row_len
@dot:
            mov a, m
            ora c
            mov m, a
            dad d
            dcr b
            jnz @dot
            ret

; Герой у входа, стражник, если он есть, на посту.
place_actors:
            lxi h, s_stand
            shld script
            mvi a, f_stand1
            sta frame
            lda start_x
            sta hero_x
            lda start_level
            sta level
            call floor_row
            sta hero_y
            lda start_dir
            sta dir
            mvi a, 3
            sta lives
            mvi a, 1
            sta foe_dead
place_guard:
            lda guard_x
            ora a
            rz
            sta foe_x
            lda guard_level
            sta foe_level
            call floor_row
            sta foe_y
            lxi h, s_watch
            shld foe_script
            mvi a, f_g_ready
            sta foe_frame
            mvi a, 0FFh
            sta foe_dir
            mvi a, guard_look
            sta foe_look
            lda guard_style
            add a
            add a
            add a
            mov e, a
            mvi d, 0
            lxi h, styles
            dad d
            lxi d, style
            mvi b, style_len
@style:
            mov a, m
            stax d
            inx h
            inx d
            dcr b
            jnz @style
            lda style
            sta foe_lives
            xra a
            sta foe_dead
            sta foe_fallen
            sta foe_side_0
            sta foe_side_1
            sta wary
            ret

; Стражник убит, а за дверью есть ещё один: тело остаётся на фоне, новый
; выходит из двери.
reserve_time equ 20
reserve:
            lda guard_next
            ora a
            rz
            lda foe_dead
            ora a
            rz
            lda foe_fallen
            ora a
            rnz
            lxi h, reserve_wait
            inr m
            mov a, m
            cpi reserve_time
            rc
            lhld back
            push h
            lxi h, backdrop
            shld back
            call draw_guard
            pop h
            shld back
            lda door_x
            adi 3
            sta guard_x
            lda door_level
            sta guard_level
            lda guard_next
            dcr a
            sta guard_style
            xra a
            sta guard_next
            sta reserve_wait
            mvi a, 200              ; скрип двери
            mvi b, 6
            call tone
            jmp place_guard

; Фляга возвращает одну жизнь. Полному сил она ни к чему: стоит и ждёт.
drink:
            lda flask_x
            ora a
            rz
            mov b, a
            lxi h, flask_level
            lda level
            cmp m
            rnz
            lda hero_x
            sub b
            inr a
            cpi 4
            rnc
            lda dead
            lxi h, fallen
            ora m
            rnz
            lxi h, lives
            mov a, m
            cpi 3
            rnc
            inr m
            mov c, b
            xra a
            sta flask_x
            lda level
            call floor_row
            dcr a
            dcr a
            lxi d, 0
            call cell_addr
            shld flask_rect         ; стереть в обоих буферах
            shld flask_rect + 4
            xchg
            lxi h, 202h
            shld flask_rect + 2
            shld flask_rect + 6
            lxi h, backdrop
            dad d
            mvi a, f_no_flask
            call draw_opaque
            mvi a, 70
            mvi b, 8
            call tone
            mvi a, 52
            mvi b, 10
            call tone
            mvi a, 40
            mvi b, 12
            jmp tone

; A = строка пола яруса A.
floor_row:
            mov b, a
            add a
            add a
            add b
            add a
            add b                   ; * 11
            adi first_floor
            ret

; ---------------------------------------------------- гнилые доски ---

crumb_time  equ 12                  ; шагов от первого касания, 2 на перерисовку
crumbs_max  equ 5

; Доска под ногами трескается, через полсекунды падает. crumbs: адрес плитки,
; смещение на экране, срок.
crumble:
            call touch
            lda guard_x
            ora a
            jz old_crumbs
            call swap
            call touch
            call swap
            jmp old_crumbs
touch:
            lda look
            mov b, a
            lda frame               ; в прыжке и на карнизе досок не касаются
            sub b
            cpi f_reach1
            jc @grounded
            cpi f_down
            rc
@grounded:
            lda fallen
            ora a
            rnz
            lda level
            mov c, a
            add a
            add c
            add a
            add a
            add c                   ; * 13
            mov c, a
            lda hero_x
            mvi b, 0FFh
@column:
            inr b
            sui 6
            jnc @column
            mov a, b
            sta crumb_column
            add c
            mov e, a
            mvi d, 0
            lxi h, map
            dad d
            mov a, m
            cpi 3
            rnz
            xchg                    ; DE = плитка
            lxi h, crumbs
            mvi b, crumbs_max
@free:
            push h
            inx h
            inx h
            inx h
            inx h
            mov a, m
            pop h
            ora a
            jz @new
            push d
            lxi d, 5
            dad d
            pop d
            dcr b
            jnz @free
            ret
@new:
            mvi a, 4                ; трещит, но ещё держит
            stax d
            mov m, e
            inx h
            mov m, d
            inx h
            push h
            lda level
            call floor_row
            mov b, a
            lda crumb_column
            mov c, a
            add a
            add c
            add a
            mov c, a
            mov a, b
            lxi d, 0
            call cell_addr
            xchg
            pop h
            mov m, e
            inx h
            mov m, d
            inx h
            mvi m, crumb_time
            lxi h, backdrop
            dad d
            mvi a, f_crumb2
            call draw_opaque
            mvi a, 25
            mvi b, 3
            jmp tone
old_crumbs:
            lxi h, crumbs
            mvi b, crumbs_max
@each:
            push b
            push h
            inx h
            inx h
            inx h
            inx h
            mov a, m
            ora a
            jz @next
            dcr m
            mov a, m
            cpi 2
            cz @fall
@next:
            pop h
            lxi d, 5
            dad d
            pop b
            dcr b
            jnz @each
            ret
; Доска, срок которой по адресу HL, обрывается.
@fall:
            dcx h
            mov d, m
            dcx h
            mov e, m                ; смещение
            dcx h
            mov b, m
            dcx h
            mov c, m
            xra a
            stax b
            push d
            push b
            lxi h, backdrop
            dad d
            mvi a, f_empty
            call draw_opaque
            pop b
            pop d
; Обломок летит до ближайшего пола. BC - плитка.
            lxi h, (-map) & 0FFFFh
            dad b
            mov a, l
            mvi b, 0FFh
@level:
            inr b
            sui 13
            jnc @level
            adi 13
            mov c, a                ; столбец
            add a
            add c
            add a
            sta debris_x
            mov c, a
            mov a, b
            push b
            call floor_row
            pop b
            sta debris_y
            mov d, b
@below:
            inr d
            mov a, d
            cpi 2
            jnc @bottom
            mov a, c
            call tile_at
            jz @below
@bottom:
            mov a, d
            call floor_row
            sta debris_to
            ret

copy_crumbs:
            lxi h, crumbs
            mvi b, crumbs_max
@each:
            push b
            push h
            inx h
            inx h
            mov e, m
            inx h
            mov d, m
            inx h
            mov a, m
            xchg
            ora a
            lxi b, 300h | 6
            cnz copy_rect
            pop h
            lxi d, 5
            dad d
            pop b
            dcr b
            jnz @each
            ret

draw_debris:
            lxi h, debris_y
            mov a, m
            ora a
            rz
            adi 3
            mov m, a
            lxi h, debris_to
            cmp m
            jc @flies
            xra a
            sta debris_y
            mvi b, 3
            mvi a, 70
            jmp tone
@flies:
            lhld debris_x
            shld object_x
            mvi a, 1
            sta object_dir
            mvi a, f_crumb2
            lxi h, debris_rect
            jmp draw_object

; Строка подсказки HL (до нуля) в фон.
put_text:
            mvi a, 2
            sta line_dirty
            lxi d, backdrop + 35 * row_len + 6
            mvi b, 66
@loop:
            mov a, m
            stax d
            inx d
            ora a
            jz @same
            inx h
@same:
            dcr b
            jnz @loop
            ret

clear_backdrop:
            lxi h, backdrop
            lxi b, screen_len
@clear:
            mvi m, 0
            inx h
            dcx b
            mov a, b
            ora c
            jnz @clear
            ret

copy_all:
            lxi h, buf_a
            call @copy
            lxi h, buf_b
@copy:
            lxi d, backdrop
            lxi b, screen_len
@byte:
            ldax d
            mov m, a
            inx d
            inx h
            dcx b
            mov a, b
            ora c
            jnz @byte
            ret

; ---------------------------------------------------------- экран ---

; Считает кадры ВГ75: рисование может занять больше одного.
poll:
            lda vg75_cmd
            ani 20h
            rz
            lxi h, frames
            inr m
            ret

present:
            lda frames
            cpi pace
            jc @wait
            mvi a, pace - 1         ; опоздали: ждать ближайшего кадра
            sta frames
@wait:
            call poll
            jz @wait
            lda frames
            cpi pace
            jc @wait
            xra a
            sta frames
            lhld back
            call set_base
            lhld front
            xchg
            lhld back
            shld front
            xchg
            shld back
            lxi h, ticks
            inr m
            ret

setup_video:
            lxi h, vg75_cmd
            mvi m, 0
            dcx h
            mvi m, row_len - 1
            mvi m, (2 << 6) | (screen_rows - 1)
            mvi m, 77h
            mvi m, 13h
            inx h
            mvi m, 27h
            mvi m, 80h              ; курсор за пределы экрана
            dcx h
            mvi m, 0FFh
            mvi m, 0FFh
            inx h
            mvi m, 0A0h
            lhld front
            mvi a, 80h
            call set_dma
            mvi a, 0A4h
            sta dma_mode
            ret

set_base:
            mvi a, 0A4h
set_dma:
            sta dma_mode
            mov a, l
            sta dma_addr
            mov a, h
            sta dma_addr
            mvi a, LOW(screen_len - 1)
            sta dma_count
            mvi a, HIGH(4000h | (screen_len - 1))
            sta dma_count
            ret

exit:
            di
            lxi sp, stack
            call release_key
            call init_video
            mvi c, 1Fh
            call putc
            jmp prompt

release_key:
            xra a
            sta kbd_cols
            lda kbd_rows
            cpi 0FFh
            jnz release_key
            ret

; ----------------------------------------------------------- звук ---

; B полупериодов тона, чем больше A, тем ниже.
tone:
            mov c, a
@loop:
            ei
            mov a, c
@high:
            dcr a
            jnz @high
            di
            mov a, c
@low:
            dcr a
            jnz @low
            dcr b
            jnz @loop
            ret

snd_step:
            mvi b, 2
            mvi a, 45
            jmp tone
snd_land:
            mvi b, 4
            mvi a, 110
            jmp tone

; Часы: тик-так раз в 16 шагов.
clock:
            lda finished
            ora a
            jz @tick
            inr a
            sta finished
            cpi 9                   ; герой успевает выпрямиться
            jz the_end
            ret
@tick:
            lda ticks
            ani 0Fh
            rnz
            lda ticks
            ani 10h
            rrc
            adi 6
            mvi b, 2
            jmp tone

win:
            lxi h, room
            inr m
            lxi h, text_win
            call put_text
            call copy_all
            mvi d, 118              ; ми, потом до: тихий перезвон
            call chime
            mvi d, 148
            call chime
            lxi b, 30000
@pause:
            dcx b
            mov a, b
            ora c
            jnz @pause
            jmp restart

; Затухающий звон: D - период, по 23 такта. Импульс намного короче периода
; и постепенно сужается, поэтому звук тихий и сходит на нет.
chime:
            mvi e, 12
@fade:
            mvi b, 18
@wave:
            ei
            mov a, e
@high:
            nop
            nop
            dcr a
            jnz @high
            di
            mov a, d
            sub e
@low:
            nop
            nop
            dcr a
            jnz @low
            dcr b
            jnz @wave
            dcr e
            jnz @fade
            ret

; ----------------------------------------------------- переменные ---

vars:
; Кто сейчас ходит: герой, а во время step_guard - стражник.
actor:
script:     ds 2
frame:      ds 1
hero_x:     ds 1
hero_y:     ds 1                    ; строка пола под ногами
level:      ds 1
dir:        ds 1                    ; 1 вправо, -1 влево
lives:      ds 1
look:       ds 1                    ; прибавляется к номеру кадра
drift:      ds 1
fallen:     ds 1
fall_index: ds 1
dead:       ds 1
side_0:     ds 1                    ; с какой стороны лезвия был
side_1:     ds 1
actor_len   equ 15
; Его противник, те же поля.
foe:
foe_script: ds 2
foe_frame:  ds 1
foe_x:      ds 1
foe_y:      ds 1
foe_level:  ds 1
foe_dir:    ds 1
foe_lives:  ds 1
foe_look:   ds 1
            ds 1
foe_fallen: ds 1
            ds 1
foe_dead:   ds 1
foe_side_0: ds 1
foe_side_1: ds 1
; Повадки нынешнего стражника, строка из styles.
style:      ds 1
style_windup: ds 1
style_attack: ds 1
style_parry: ds 1
style_riposte: ds 1
style_closer: ds 1
style_feint: ds 1
            ds 1
reserve_wait: ds 1
flask_rect: ds 8
door_rect:  ds 8
finished:   ds 1                    ; часы остановлены, шагов с тех пор
front:      ds 2
back:       ds 2
hero_rect:  ds 8                    ; где нарисовано: смещение, ширина, высота
guard_rect: ds 8
blade_rect_0: ds 8                  ; сейчас и то же шагом раньше
blade_rect_1: ds 8
carriage_rect: ds 8
pendulum_x: ds 1                    ; тот маятник, который считается; 0 - нет
pendulum_row: ds 1
pendulum_rect: ds 2
blade_phase: ds 1
probe:      ds 1
target_rides: ds 1
carriage_dir: ds 1
carriage_wait: ds 1
rect_w:     ds 1
rect_h:     ds 1
object_x:   ds 1
object_y:   ds 1
object_dir: ds 1
object_top: ds 1
raw:        ds 1
keys:       ds 1
used:       ds 1
frames:     ds 1
ticks:      ds 1
target:     ds 1
draw_rows:  ds 1
blade_side: ds 1
wary:       ds 1                    ; растёт от ударов героя
line_dirty: ds 1                    ; в скольких буферах обновить нижнюю строку
line_shown: ds 1
debris_rect: ds 8
debris_x:   ds 1
debris_y:   ds 1                    ; 0 - обломка нет
debris_to:  ds 1
crumbs:     ds crumbs_max * 5
crumb_column: ds 1
blade_entry: ds 2
map:        ds 39                   ; 0 пусто, 1 пол, 2 стена, 3 гнилая доска, 4 трещит
map_at:     ds 2
cell_at:    ds 2
tile_level: ds 1
tile_column: ds 1
; Описание комнаты, в том же порядке, что в build.ts.
room_vars:
start_x:    ds 1
start_level: ds 1
start_dir:  ds 1
door_x:     ds 1
door_level: ds 1
guard_x:    ds 1                    ; 0 - стражника нет
guard_level: ds 1
guard_min:  ds 1                    ; левее не заходит
guard_style: ds 1
guard_next: ds 1                    ; за дверью ещё один: повадки + 1
flask_x:    ds 1                    ; 0 - фляги нет
flask_level: ds 1
lever_x:    ds 1                    ; 0 - рычага нет или он уже опущен
lever_level: ds 1
blade_0:    ds 2                    ; столбец и строка подвеса, 0 - нет
blade_1:    ds 2
carriage_x: ds 1                    ; 0 - каретки нет
carriage_level: ds 1
carriage_min: ds 1
carriage_max: ds 1
gear0_at:   ds 2                    ; 0 - шестерён нет
gear1_at:   ds 2
room_name:  ds 2
room_vars_len equ 28
vars_end:
intro:      db 1                    ; 0 - без заставки (для проверок)
room:       db 0                    ; не сбрасывается с новой попыткой
seed:       dw 5A31h                ; не сбрасывается с новой попыткой

