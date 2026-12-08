; Тест аппаратного вертикального скролла на Радио-86РК (32 КБ, стандартный
; монитор). Экран не копируется: на каждом шаге программа рисует новую
; строку сразу под видимым окном и сдвигает начальный адрес ПДП (канал 2
; ВТ57, порт E004h) на 78 байт, то есть на одну строку ВГ75.
;
; Адрес меняется во время обратного хода по кадру. Момент ловится по биту
; IR (20h) регистра состояния ВГ75 (C001h): ВГ75 ставит его в начале
; последней строки кадра, а чтение регистра его сбрасывает. Если IR не
; приходит (ждём около двух кадров), в строках вместо SYNC выводится
; NOIR, и скролл продолжается без синхронизации.
;
; Окно скользит по памяти от 0800h до 7600h. Когда оно доходит до конца,
; текущие 30 строк один раз копируются в начало, и окно возвращается к
; 0800h. Копирование идёт за пределами видимого окна, так что на экране
; его быть не должно.
;
; Каждая строка: номер строки (hex), SYNC или NOIR, диагональ из # и
; стенка ! справа. На ровном скролле диагональ движется плавно, без
; разрывов, а номера идут подряд. Срыв кадра виден как ступенька в
; диагонали или скачок номеров.
;
; Любая клавиша: возврат экрана на 76D0h и выход в монитор.

vg75_data   equ 0C000h
vg75_cmd    equ 0C001h
dma_addr    equ 0E004h      ; канал 2, адрес (с автозагрузкой пишется и в канал 3)
dma_mode    equ 0E008h
kbd_cols    equ 8000h            ; ВВ55 клавиатуры, порт A (столбцы)
kbd_rows    equ 8001h            ; порт B (строки)
prompt      equ 0F86Ch

row_len     equ 78
window      equ 30 * row_len        ; 2340 байт, как у монитора
buf         equ 0800h
limit       equ 7600h               ; дальше переменные монитора
max_base    equ limit - window - row_len
speed       equ 2                   ; кадров на строку (25 строк в секунду)
ir_timeout  equ 2000                ; около двух кадров ожидания IR

            org 0
            section hwscroll

start:
            lxi sp, buf
            ; курсор в позицию 0,0, за пределы видимой области
            mvi a, 80h
            sta vg75_cmd
            xra a
            sta vg75_data
            sta vg75_data
            ; разрешить прерывания ВГ75, чтобы выставлялся IR
            mvi a, 0A0h
            sta vg75_cmd

            lxi h, 0
            shld row_no
            xra a
            sta no_ir
            lxi h, buf
            shld base

            mvi c, 30
fill:
            push b
            push h
            call draw_row
            lhld row_no
            inx h
            shld row_no
            pop h
            lxi d, row_len
            dad d
            pop b
            dcr c
            jnz fill

            call wait_vblank
            lhld base
            call set_base

loop:
            ; новая строка сразу под окном, пока она не видна
            lhld base
            lxi d, window
            dad d
            call draw_row
            lhld row_no
            inx h
            shld row_no

            mvi a, speed - 1
            sta frames
pause:
            lda frames
            ora a
            jz advance
            dcr a
            sta frames
            call wait_vblank
            call key_down
            jnz exit
            jmp pause

advance:
            lhld base
            lxi d, row_len
            dad d
            xchg                    ; DE = новый адрес окна
            lxi h, max_base
            mov a, l
            sub e
            mov a, h
            sbb d
            xchg                    ; HL = новый адрес окна
            jnc no_wrap
            ; окно дошло до конца: перенести 30 строк в начало
            lxi d, buf
            lxi b, window
            call copy
            lxi h, buf
no_wrap:
            shld base

            call wait_vblank
            lhld base
            call set_base

            call key_down
            jz loop

exit:
            call wait_vblank
            lxi h, 76D0h
            call set_base
            jmp prompt

; Флаг Z сброшен, если нажата любая клавиша. Опрашивает матрицу напрямую:
; F812h монитора на нажатой клавише выдерживает паузу и тормозит скролл.
key_down:
            xra a
            sta kbd_cols
            lda kbd_rows
            cpi 0FFh
            ret

; Начальный адрес ПДП := HL. Запись режима A4h (как у монитора) сбрасывает
; триггер младшего/старшего байта ВТ57.
set_base:
            mvi a, 0A4h
            sta dma_mode
            mov a, l
            sta dma_addr
            mov a, h
            sta dma_addr
            ret

; Ждёт начала последней строки кадра (бит IR = 20h в C001h). Сначала ждёт,
; пока бит сброшен (чтение сбрасывает старый IR), потом ждёт его установки.
; Если IR не приходит, ставит флаг no_ir и возвращается.
wait_vblank:
            lxi d, ir_timeout
wv_clear:
            lda vg75_cmd
            ani 20h
            jz wv_wait
            dcx d
            mov a, d
            ora e
            jnz wv_clear
            jmp wv_timeout
wv_wait:
            lxi d, ir_timeout
wv_set:
            lda vg75_cmd
            ani 20h
            rnz
            dcx d
            mov a, d
            ora e
            jnz wv_set
wv_timeout:
            mvi a, 1
            sta no_ir
            ret

; Рисует строку номер row_no по адресу HL.
draw_row:
            push h
            mvi b, row_len
            mvi a, 20h
dr_clear:
            mov m, a
            inx h
            dcr b
            jnz dr_clear
            pop h
            push h

            lxi d, 8
            dad d
            lxi d, row_label
            call put_str
            push h
            lhld row_no
            mov a, h
            mov c, l
            pop h
            call put_hex
            mov a, c
            call put_hex
            inx h
            lxi d, sync_label
            lda no_ir
            ora a
            jz dr_sync
            lxi d, no_ir_label
dr_sync:
            call put_str

            pop h
            push h
            lxi d, 70
            dad d
            mvi m, '!'
            pop h
            lda row_no
            ani 1Fh
            adi 30
            mov e, a
            mvi d, 0
            dad d
            mvi m, '#'
            ret

put_str:
            ldax d
            ora a
            rz
            mov m, a
            inx h
            inx d
            jmp put_str

put_hex:
            push psw
            rrc
            rrc
            rrc
            rrc
            call put_digit
            pop psw
put_digit:
            ani 0Fh
            adi 30h
            cpi 3Ah
            jc pd_out
            adi 7
pd_out:
            mov m, a
            inx h
            ret

; Копирует BC байт из HL в DE.
copy:
            mov a, m
            stax d
            inx h
            inx d
            dcx b
            mov a, b
            ora c
            jnz copy
            ret

row_label:      db "ROW ", 0
sync_label:     db "SYNC", 0
no_ir_label:    db "NOIR", 0

row_no:         dw 0
base:           dw 0
frames:         db 0
no_ir:          db 0
