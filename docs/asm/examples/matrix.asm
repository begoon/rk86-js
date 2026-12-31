; МАТРИЦА для Радио-86РК (32 КБ, монитор mon32): падающие буквы из фильма.
;
; Клавиши 1, 2, 3: схема цвета (1 Толкалин, 2 Акименко, 3 Апогей).
; Любая другая клавиша: выход в монитор.
;
; Экран: 78x30, как в мониторе. ВГ75 переключён в режим видимых атрибутов:
; код цвета занимает клетку, и она пустая. Буквы стоят в чётных столбцах, а
; коды цвета между ними, поэтому у каждой буквы свой цвет: голова капли
; белая, хвост зелёный. Памяти и ПДП на строку нужно столько же, 78 байт.
;
; В каждом из 39 столбцов по две капли. Скорость у них общая, поэтому они
; не догоняют друг друга. За шаг меняются только пять клеток капли: новая
; голова, бывшая голова и три клетки гаснущего хвоста. Остальные буквы стоят
; на месте, лишь изредка случайная буква сменяется другой.

vg75_data   equ 0C000h
vg75_cmd    equ 0C001h
dma_addr    equ 0E004h
dma_count   equ 0E005h
dma_mode    equ 0E008h
putc        equ 0F809h
scan_key    equ 0F81Bh  ; A = код клавиши, FFh: не нажата, FEh: РУС/ЛАТ
init_video  equ 0F82Dh
prompt      equ 0F86Ch

screen      equ 76D0h
row_len     equ 78
rows        equ 30
screen_len  equ rows * row_len
columns     equ row_len / 2
stack       equ 7000h

blank       equ 20h
min_length  equ 8       ; длина капли: 8..23
min_gap     equ 3       ; просвет между каплями: 3..10
mutations   equ 10      ; попыток сменить букву за кадр

; Столбец в таблице drops
c_timer     equ 0       ; кадров до следующего шага
c_period    equ 1       ; кадров на шаг
c_drop_a    equ 2       ; строка головы (со знаком), длина
c_drop_b    equ 4
c_size      equ 6

            org 0
            section matrix

start:
            lxi sp, stack
            call release_key    ; ВК после команды G
            call build_rows
            mvi a, '1'
            call set_scheme
            call clear
            call init_drops
            call setup_video

main_loop:
            call wait_vblank
            call step_columns
            call mutate
            call scan_key
            cpi 0FEh            ; FEh и FFh: ничего не нажато
            jnc main_loop
            cpi '1'
            jc exit
            cpi '4'
            jnc exit
            lxi h, scheme
            cmp m
            jz main_loop
            call set_scheme
            call paint_all
            jmp main_loop

exit:
            call release_key    ; чтобы клавиша не попала в монитор
            ; В режиме монитора код цвета занимает лишний байт ПДП, и с ними
            ; кадр разошёлся бы со счётчиком: сначала стереть их.
            call clear_screen
            call init_video
            mvi c, 1Fh          ; очистить экран
            call putc
            jmp prompt

; Ждёт, пока все клавиши отпущены. Заодно крутит генератор случайных чисел.
release_key:
            call random
            call scan_key
            cpi 0FFh
            jnz release_key
            ret

; ------------------------------------------------------------ экран ---

; Как в мониторе, но с видимыми атрибутами (D3h вместо 93h) и без курсора.
setup_video:
            lxi h, vg75_cmd
            mvi m, 0
            dcx h
            mvi m, row_len - 1
            mvi m, rows - 1
            mvi m, 99h
            mvi m, 0D3h
            inx h
            mvi m, 27h
            mvi m, 80h          ; курсор за пределы экрана
            dcx h
            mvi m, 0FFh
            mvi m, 0FFh
            inx h
            mvi m, 0A0h         ; разрешить бит IR
            lda vg75_cmd        ; сбросить старый IR
            call wait_vblank    ; и включить ПДП на границе кадра
            lxi h, dma_mode
            mvi m, 80h
            lxi h, dma_addr
            mvi m, LOW(screen)
            mvi m, HIGH(screen)
            inx h
            mvi m, LOW(screen_len - 1)
            mvi m, HIGH(4000h | (screen_len - 1))
            lxi h, dma_mode
            mvi m, 0A4h
            ret

; Ждёт начала обратного хода кадра.
wait_vblank:
            lxi b, 2500         ; не зависать, если бита IR нет
@loop:
            lda vg75_cmd
            ani 20h
            rnz
            dcx b
            mov a, b
            ora c
            jnz @loop
            ret

clear:
            call clear_screen
; Все коды цвета зелёные.
paint_all:
            lxi h, screen + 1
            lxi b, screen_len / 2
@loop:
            lda green
            mov m, a
            inx h
            inx h
            dcx b
            mov a, b
            ora c
            jnz @loop
            ret

clear_screen:
            lxi h, screen
            lxi b, screen_len
@loop:
            mvi m, blank
            inx h
            dcx b
            mov a, b
            ora c
            jnz @loop
            ret

; Схема цвета A = '1'..'3'.
set_scheme:
            sta scheme
            sui '1'
            mov e, a
            add a
            add e
            mov e, a
            mvi d, 0
            lxi h, schemes
            dad d
            mov a, m
            sta green
            inx h
            mov a, m
            sta white
            inx h
            mov a, m
            sta paint
            ret

; Зелёный, белый и сторона, с которой от буквы стоит её код цвета. У
; Толкалина и Акименко код действует уже на клетку перед собой, поэтому он
; справа (INX H), у Апогея только на следующие, поэтому слева (DCX H).
schemes:
            db 84h, 8Dh, 23h
            db 85h, 80h, 23h
            db 85h, 80h, 2Bh

; Красит букву по адресу HL в цвет A.
paint:
            inx h               ; или dcx h, см. set_scheme
            mov m, a
            ret

; HL = адрес клетки в строке A столбца column. CY = 0: строка вне экрана
; (отрицательные номера тоже).
cell:
            cpi rows
            rnc
            add a
            mov e, a
            mvi d, 0
            lxi h, row_table
            dad d
            mov e, m
            inx h
            mov d, m
            lhld column
            dad d
            stc
            ret

; Таблица адресов строк.
build_rows:
            lxi h, row_table
            lxi d, screen
            mvi c, rows
@loop:
            mov m, e
            inx h
            mov m, d
            inx h
            mov a, e            ; DE = DE + row_len
            adi row_len
            mov e, a
            mvi a, 0
            adc d
            mov d, a
            dcr c
            jnz @loop
            ret

; ------------------------------------------------------------ капли ---

init_drops:
            lxi h, drops
            mvi c, columns
@loop:
            push b
            call random
            ani 7
            inr a
            mov m, a            ; c_timer
            inx h
            call random_period
            mov m, a            ; c_period
            inx h
            call random
            ani 31
            cma                 ; -1..-32
            mov m, a
            inx h
            call random_length
            mov m, a
            inx h
            xchg
            lxi h, -2
            dad d               ; HL = капля A, DE = капля B
            call respawn
            xchg
            pop b
            dcr c
            jnz @loop
            ret

; Сдвигает те столбцы, которым пора.
step_columns:
            lxi h, 0
            shld column
            lxi h, drops
            mvi c, columns
@loop:
            push b
            push h
            dcr m
            jnz @next
            mov d, h
            mov e, l
            inx h
            mov a, m
            stax d              ; c_timer = c_period
            inx h
            mov d, h
            mov e, l
            inx h
            inx h               ; DE = капля A, HL = капля B
            push d
            push h
            call step_drop
            pop d
            pop h
            call step_drop
@next:
            lhld column
            inx h
            inx h
            shld column
            pop h
            lxi d, c_size
            dad d
            pop b
            dcr c
            jnz @loop
            ret

; Сдвигает каплю DE на строку вниз. HL: другая капля этого столбца.
step_drop:
            push h
            push d
            xchg
            inr m
            mov b, m            ; B = строка головы
            inx h
            mov a, b
            sub m
            mov c, a            ; C = строка за концом хвоста

            mov a, b
            call cell
            jnc @was_head
            call random_letter
            mov m, a
            lda white
            call paint
@was_head:
            mov a, b
            dcr a
            call cell
            jnc @tail
            lda green
            call paint
@tail:
            mov a, c
            adi 3
            call cell
            jnc @tail_dot
            mvi m, ':'
@tail_dot:
            mov a, c
            inr a
            call cell
            jnc @tail_end
            mvi m, '.'
@tail_end:
            mov a, c
            call cell
            jnc @gone
            mvi m, blank
@gone:
            pop d
            pop h
            mov a, c
            ora a
            rm                  ; хвост ещё не весь на экране
            cpi rows
            rc

; Ставит каплю DE над экраном, выше хвоста капли HL.
respawn:
            mov a, m
            inx h
            sub m               ; строка за хвостом другой капли
            jm @above
            mvi a, -1
@above:
            mov b, a
            call random
            ani 7
            adi min_gap
            mov c, a
            mov a, b
            sub c
            stax d
            inx d
            call random_length
            stax d
            inx d
            ret

random_length:
            call random
            ani 15
            adi min_length
            ret

random_period:
            push h
            push d
            call random
            ani 7
            mov e, a
            mvi d, 0
            lxi h, periods
            dad d
            mov a, m
            pop d
            pop h
            ret

periods:    db 2, 3, 3, 4, 4, 5, 6, 7

; Меняет несколько случайных букв на экране.
mutate:
            mvi c, mutations
@loop:
            call random
            ani 63
            cpi columns
            jnc @next
            add a
            mov l, a
            mvi h, 0
            shld column
            call random
            ani 31
            call cell
            jnc @next
            mov a, m
            cpi blank
            jz @next
            cpi '.'
            jz @next
            cpi ':'
            jz @next
            call random_letter
            mov m, a
@next:
            dcr c
            jnz @loop
            ret

random_letter:
            push h
            push d
            call random
            ani 63
            mov e, a
            mvi d, 0
            lxi h, letters
            dad d
            mov a, m
            pop d
            pop h
            ret

; 64 символа: 60h-7Eh в знакогенераторе РК русские буквы от Ю до Ч.
letters:
            db 60h, 61h, 62h, 63h, 64h, 65h, 66h, 67h
            db 68h, 69h, 6Ah, 6Bh, 6Ch, 6Dh, 6Eh, 6Fh
            db 70h, 71h, 72h, 73h, 74h, 75h, 76h, 77h
            db 78h, 79h, 7Ah, 7Bh, 7Ch, 7Dh, 7Eh
            db "0123456789"
            db "DFGIJLNQRSUVWYZ"
            db "=+*<>#%&"

; A = случайный байт. Остальные регистры сохраняются.
random:
            push h
            push d
            lhld seed
            mov d, h
            mov e, l
            dad h
            dad h
            dad d               ; seed * 5 + 3619h
            lxi d, 3619h
            dad d
            shld seed
            mov a, h
            xra l
            pop d
            pop h
            ret

seed:       dw 1999h
scheme:     db 0
green:      db 0
white:      db 0
column:     dw 0                ; смещение столбца в строке

row_table:  ds rows * 2
drops:      ds columns * c_size

            end
