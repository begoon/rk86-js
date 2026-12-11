; Split Screen Scroll Demo, SEGABOY, 2022 (каталог: splitscreen.rkr).
;
; Делит экран Радио-86РК на две половины по 15 строк, которые прокручиваются
; независимо: стоят, едут вверх или вниз, навстречу друг другу.
;
; Картинка (две копии экрана подряд) лежит в буфере new_screen за кодом.
; На каждом кадре, дождавшись бита IR (20h) регистра состояния ВГ75,
; программа перепрограммирует ПДП ВТ57: канал 2 — на начало верхней
; половины (BC) со счётчиком на 15 строк, канал 3 (автозагрузка) — на
; начало нижней (DE). Канал 2 отдаёт ВГ75 верхнюю половину, исчерпывает
; счётчик, перезагружается из канала 3 и отдаёт нижнюю. Сдвиг BC или DE на
; 78 байт за кадр прокручивает половину на строку.
;
; Регистры ВТ57 адресованы как F804h–F808h: на РК86 ВТ57 принимает запись
; во всей области E000h–FFFFh, так что это те же E004h–E008h.
; print_dump (F9C5h) и copy_data (F9FFh) — подпрограммы монитора mon32.
;
; Перенесено из синтаксиса Pretty 8080 Assembler в asm8: шестнадцатеричные
; $xx записаны как xxh. Код собирается в те же байты, что и splitscreen.rkr.

    .org 0

crt_par  equ  0C000h
crt_com  equ  0C001h
crt_cursor    equ  80h
crt_ir        equ  20h

dma_adr2  equ  0F804h
dma_cnt2  equ  0F805h
dma_adr3  equ  0F806h
dma_cnt3  equ  0F807h
dma_mode  equ  0F808h

print_text  equ  0F818h
print_dump  equ  0F9C5h
copy_data   equ  0F9FFh

full_screen   equ  78*30
half_screen   equ  78*15
screen_data   equ  4000h + (half_screen - 1)
screen_adr    equ  76D0h
screen_end    equ  screen_adr + (full_screen - 1)

;------------------------------

program_begin:

  lxi  h, text_1      ;
  call print_text     ;
  lxi  h, 0           ;
  lxi  d, 9Fh         ;  выводим дамп
  call print_dump     ;
  lxi  h, text_2      ;
  call print_text     ;

  mvi  a, crt_cursor  ;
  sta  crt_com   ;
  mvi  a, 0FFh         ;  убираем курсор
  sta  crt_par   ;
  sta  crt_par   ;

  lxi  b, new_screen  ;
  lxi  d, screen_end  ;
  lxi  h, screen_adr  ;
  call copy_data      ;  копируем экран
  lxi  h, screen_adr  ;
  call copy_data      ;

  call set_dma


main_loop:

  call stop_stop
  call stop_up
  call stop_stop
  call up_stop
  call stop_stop
  call stop_down
  call stop_stop
  call down_stop

  call stop_stop
  call stop_up
  call stop_stop
  call down_stop
  call stop_stop
  call stop_down
  call stop_stop
  call up_stop

  call stop_stop
  call down_up
  call stop_stop
  call up_down
  call stop_stop
  call up_up
  call stop_stop
  call down_down

  jmp  main_loop

stop_stop:
  mvi  a, 20
  sta  counter
  lxi  b, new_screen
  lxi  d, new_screen + half_screen
stop_stop_1:
  call vsync
  lda  counter
  dcr  a
  sta  counter
  jnz  stop_stop_1
  ret

stop_up:
  mvi  a, 30
  sta  counter
  lxi  b, new_screen
  lxi  d, new_screen + half_screen
stop_up_1:
  call vsync
  mov  a, e
  adi  78
  mov  e, a
  mov  a, d
  aci  0
  mov  d, a
  lda  counter
  dcr  a
  sta  counter
  jnz  stop_up_1
  ret

up_stop:
  mvi  a, 30
  sta  counter
  lxi  b, new_screen
  lxi  d, new_screen + half_screen
up_stop_1:
  call vsync
  mov  a, c
  adi  78
  mov  c, a
  mov  a, b
  aci  0
  mov  b, a
  lda  counter
  dcr  a
  sta  counter
  jnz  up_stop_1
  ret

stop_down:
  mvi  a, 30
  sta  counter
  lxi  b, new_screen
  lxi  d, new_screen + full_screen + half_screen
stop_down_1:
  call vsync
  mov  a, e
  sui  78
  mov  e, a
  mov  a, d
  sbi  0
  mov  d, a
  lda  counter
  dcr  a
  sta  counter
  jnz  stop_down_1
  ret

down_stop:
  mvi  a, 30
  sta  counter
  lxi  b, new_screen + full_screen
  lxi  d, new_screen + half_screen
down_stop_1:
  call vsync
  mov  a, c
  sui  78
  mov  c, a
  mov  a, b
  sbi  0
  mov  b, a
  lda  counter
  dcr  a
  sta  counter
  jnz  down_stop_1
  ret

down_up:
  mvi  a, 30
  sta  counter
  lxi  b, new_screen + full_screen
  lxi  d, new_screen + half_screen
down_up_1:
  call vsync
  mov  a, c
  sui  78
  mov  c, a
  mov  a, b
  sbi  0
  mov  b, a
  mov  a, e
  adi  78
  mov  e, a
  mov  a, d
  aci  0
  mov  d, a
  lda  counter
  dcr  a
  sta  counter
  jnz  down_up_1
  ret

up_down:
  mvi  a, 30
  sta  counter
  lxi  b, new_screen
  lxi  d, new_screen + full_screen + half_screen
up_down_1:
  call vsync
  mov  a, c
  adi  78
  mov  c, a
  mov  a, b
  aci  0
  mov  b, a
  mov  a, e
  sui  78
  mov  e, a
  mov  a, d
  sbi  0
  mov  d, a
  lda  counter
  dcr  a
  sta  counter
  jnz  up_down_1
  ret

up_up:
  mvi  a, 30
  sta  counter
  lxi  b, new_screen
  lxi  d, new_screen + half_screen
up_up_1:
  call vsync
  mov  a, c
  adi  78
  mov  c, a
  mov  a, b
  aci  0
  mov  b, a
  mov  a, e
  adi  78
  mov  e, a
  mov  a, d
  aci  0
  mov  d, a
  lda  counter
  dcr  a
  sta  counter
  jnz  up_up_1
  ret

down_down:
  mvi  a, 30
  sta  counter
  lxi  b, new_screen + full_screen
  lxi  d, new_screen + full_screen + half_screen
down_down_1:
  call vsync
  mov  a, c
  sui  78
  mov  c, a
  mov  a, b
  sbi  0
  mov  b, a
  mov  a, e
  sui  78
  mov  e, a
  mov  a, d
  sbi  0
  mov  d, a
  lda  counter
  dcr  a
  sta  counter
  jnz  down_down_1
  ret

set_dma:

  lxi  b, new_screen
  lxi  d, new_screen + half_screen
  lxi  h, screen_data
  lda  crt_com

vsync:

  lda  crt_com
  ani  crt_ir
  jz   vsync

  mvi  a, 0
  sta  dma_mode

  mov  a, c
  sta  dma_adr2
  mov  a, b
  sta  dma_adr2
  mov  a, l
  sta  dma_cnt2
  mov  a, h
  sta  dma_cnt2

  mov  a, e
  sta  dma_adr3
  mov  a, d
  sta  dma_adr3
  mov  a, l
  sta  dma_cnt3
  mov  a, h
  sta  dma_cnt3

  mvi  a, 0A4h
  sta  dma_mode

  ret

;------------------------------

text_1:
db 10, 13, 10, 13
db '   SPLIT SCREEN SCROLL DEMO                  2022 SEGABOY       '
db 0
text_2:
db 10, 13, 10, 13, 10, 13
db '    *** ***  *    * *****    ***  *** ***  **** **** *   *      '
db '   *    *  * *    *   *     *    *    *  * *    *    **  *      '
db '    **  ***  *    *   *      **  *    ***  ***  ***  * * *      '
db '      * *    *    *   *        * *    *  * *    *    *  **      '
db '   ***  *    **** *   *     ***   *** *  * **** **** *   *      '
db 10, 13
db '          ***  *** ***   **  *    *      ***  **** *   *  **    '
db '         *    *    *  * *  * *    *      *  * *    ** ** *  *   '
db '          **  *    ***  *  * *    *      *  * ***  * * * *  *   '
db '            * *    *  * *  * *    *      *  * *    *   * *  *   '
db '         ***   *** *  *  **  **** ****   ***  **** *   *  **   '
db 0

;------------------------------

counter: db 0

new_screen:
