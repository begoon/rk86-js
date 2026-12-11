; Тест аппаратной прокрутки «Пикачу» для Радио-86РК (каталог: pikachu.rkr).
;
; Распаковывает картинку (байт меньше 80h — сам байт, 8xh — следующий байт
; x+1 раз, 80h — конец) в буфер с 03E2h, настраивает ВГ75 на 78×38 и ПДП
; (канал 2 ВТ57) на буфер ровно в один кадр, 2964 байта.
;
; Каждый кадр, дождавшись бита IR (20h) регистра состояния ВГ75, пишет в
; счётчик канала 3 (E007h) размер кадра ± 1 или ± 78 байт по нажатым
; стрелкам (диагонали — двумя стрелками сразу). Канал 2 перезагружается из
; канала 3 в режиме автозагрузки, ПДП работает непрерывно, поэтому каждый
; следующий кадр начинается на столбец или строку дальше, и картинка едет.
; Без клавиши счётчик равен кадру, и она стоит. Видеопамять не меняется.
;
; Перенесено из синтаксиса Pretty 8080 Assembler в asm8: шестнадцатеричные
; $xx записаны как xxh, двоичные маски — в hex (биты в комментарии),
; переходы .+N — как $+N. Код собирается в те же байты, что и pikachu.rkr.

    .org 0

;------------------------------------------

program_begin:
  mvi  a, 0FDh
  sta  8000h
  lxi  d, 00ECh
  lxi  h, 03E2h

unpack_data:
  ldax d
  inx  d
  cpi  80h
  jz   init_crt
  jnc  $+8
  mov  m, a
  inx  h
  jmp  unpack_data
  ani  7Fh
  mov  c, a
  ldax d
  inx  d
  mov  m, a
  inx  h
  dcr  c
  jp   $-3
  jmp  unpack_data

init_crt:
  lxi  h, 0C001h
  mov  a, m
  mov  a, m
  ani  20h
  jz   $-3
  mvi  m, 0
  dcr  l
  mvi  m, 4Dh
  mvi  m, 25h
  mvi  m, 77h
  mvi  m, 53h
  inr  l
  mvi  m, 80h
  dcr  l
  mvi  m, 0FFh
  mvi  m, 0FFh
  inr  l
  mvi  m, 27h
  lxi  h, 0C001h
  mov  a, m
  mov  a, m
  ani  20h
  jz   $-3

init_dma:
  lxi  h, 0E008h
  mvi  m, 80h
  mvi  l, 4
  mvi  m, 0E2h
  mvi  m, 03h
  inr  l
  mvi  m, 93h
  mvi  m, 4Bh
  mvi  l, 8
  mvi  m, 0A4h

key_scan:
  lda  8001h
  ori  0Fh              ; 00001111b

  cpi  7Fh              ; 01111111b
  jz   $+8
  cpi  2Fh              ; 00101111b
  jnz  $+9
  lxi  d, 4B93h + 78
  jmp  set_dma

  cpi  3Fh              ; 00111111b
  jnz  $+9
  lxi  d, 4B93h + 78 + 1
  jmp  set_dma

  cpi  0BFh             ; 10111111b
  jz   $+8
  cpi  1Fh              ; 00011111b
  jnz  $+9
  lxi  d, 4B93h + 1
  jmp  set_dma

  cpi  9Fh              ; 10011111b
  jnz  $+9
  lxi  d, 4B93h - 78 + 1
  jmp  set_dma

  cpi  0DFh             ; 11011111b
  jz   $+8
  cpi  8Fh              ; 10001111b
  jnz  $+9
  lxi  d, 4B93h - 78
  jmp  set_dma

  cpi  0CFh             ; 11001111b
  jnz  $+9
  lxi  d, 4B93h - 78 - 1
  jmp  set_dma

  cpi  0EFh             ; 11101111b
  jz   $+8
  cpi  4Fh              ; 01001111b
  jnz  $+9
  lxi  d, 4B93h - 1
  jmp  set_dma

  cpi  6Fh              ; 01101111b
  jnz  $+9
  lxi  d, 4B93h + 78 - 1
  jmp  set_dma

  lxi  d, 4B93h

set_dma:
  lxi  h, 0E007h
  mov  m, e
  mov  m, d

  lxi  h, 0C001h
  mov  a, m
  mov  a, m
  ani  20h
  jz   $-3

  jmp  key_scan
;------------------------------------------------------

data_pack:
db   0FFh, 00h, 0F1h, 00h, 0BFh, 17h, 8Dh, 00h, 85h, 17h, 82h, 00h, 82h, 03h, 0A3h, 17h, 82h, 03h, 82h, 00h, 89h, 17h, 8Dh, 00h, 85h, 17h, 11h, 82h, 00h, 04h, 14h, 10h, 00h, 02h, 03h, 07h, 99h, 17h, 13h, 03h, 01h, 00h, 04h, 14h, 10h, 82h, 00h, 06h, 89h, 17h, 8Dh, 00h, 86h, 17h, 82h, 00h, 02h, 83h, 17h, 14h, 10h, 00h, 03h, 95h, 17h, 03h, 00h, 04h, 14h, 83h, 17h, 01h, 82h, 00h, 8Ah, 17h, 8Dh, 00h, 86h, 17h, 15h, 82h, 00h, 86h, 17h, 14h, 10h, 02h, 07h, 83h, 17h, 87h, 03h, 83h, 17h, 13h, 01h, 04h, 14h, 86h, 17h, 82h, 00h, 16h, 8Ah, 17h, 8Dh, 00h, 87h, 17h, 10h, 00h, 00h, 06h, 87h, 17h, 15h, 10h, 02h, 03h, 00h, 00h, 87h, 14h, 00h, 00h, 03h, 01h, 04h, 16h, 87h, 17h, 11h, 00h, 00h, 04h, 8Bh, 17h, 8Dh, 00h, 88h, 17h, 10h, 00h, 00h, 89h, 17h, 15h, 14h, 8Bh, 17h, 14h, 16h, 89h, 17h, 00h, 00h, 04h, 8Ch, 17h, 8Dh, 00h, 89h, 17h, 15h, 00h, 07h, 0A1h, 17h, 13h, 00h, 16h, 8Dh, 17h, 8Dh, 00h, 8Ah, 17h, 15h, 00h, 07h, 9Fh, 17h, 13h, 00h, 16h, 8Eh, 17h, 8Dh, 00h, 8Ch, 17h, 10h, 03h, 9Dh, 17h, 03h, 04h, 90h, 17h, 8Dh, 00h, 8Dh, 17h, 14h, 00h, 03h, 13h, 97h, 17h, 07h, 03h, 00h, 14h, 88h, 17h, 13h, 07h, 86h, 17h, 8Dh, 00h, 8Fh, 17h, 10h, 00h, 82h, 17h, 13h, 00h, 14h, 07h, 89h, 17h, 13h, 14h, 00h, 07h, 82h, 17h, 00h, 04h, 89h, 17h, 13h, 04h, 00h, 86h, 17h, 8Dh, 00h, 90h, 17h, 00h, 17h, 17h, 13h, 00h, 06h, 17h, 11h, 07h, 87h, 17h, 13h, 06h, 17h, 11h, 00h, 07h, 17h, 17h, 00h, 89h, 17h, 03h, 04h, 17h, 00h, 86h, 17h, 8Dh, 00h, 8Fh, 17h, 13h, 04h, 17h, 17h, 11h, 00h, 00h, 03h, 00h, 06h, 87h, 17h, 11h, 00h, 03h, 00h, 00h, 06h, 17h, 17h, 10h, 07h, 87h, 17h, 01h, 14h, 17h, 17h, 00h, 86h, 17h, 8Dh, 00h, 8Fh, 17h, 11h, 06h, 17h, 17h, 15h, 04h, 04h, 00h, 00h, 16h, 87h, 17h, 15h, 00h, 00h, 10h, 10h, 16h, 17h, 17h, 11h, 06h, 85h, 17h, 13h, 01h, 16h, 82h, 17h, 10h, 07h, 85h, 17h, 8Dh, 00h, 8Fh, 17h, 01h, 16h, 82h, 17h, 15h, 01h, 01h, 16h, 83h, 17h, 10h, 04h, 83h, 17h, 15h, 02h, 02h, 16h, 82h, 17h, 15h, 02h, 84h, 17h, 13h, 04h, 16h, 83h, 17h, 11h, 06h, 85h, 17h, 8Dh, 00h, 8Fh, 17h, 00h, 99h, 17h, 00h, 83h, 17h, 01h, 04h, 85h, 17h, 11h, 06h, 85h, 17h, 8Dh, 00h, 8Fh, 17h, 00h, 88h, 17h, 03h, 17h, 17h, 03h, 03h, 17h, 17h, 03h, 88h, 17h, 00h, 82h, 17h, 01h, 16h, 86h, 17h, 11h, 06h, 85h, 17h, 8Dh, 00h, 8Eh, 17h, 11h, 06h, 88h, 17h, 10h, 02h, 01h, 14h, 14h, 02h, 01h, 04h, 88h, 17h, 11h, 06h, 13h, 00h, 16h, 88h, 17h, 00h, 85h, 17h, 8Dh, 00h, 8Eh, 17h, 11h, 06h, 89h, 17h, 15h, 06h, 17h, 17h, 11h, 16h, 89h, 17h, 11h, 00h, 04h, 8Ah, 17h, 00h, 85h, 17h, 8Dh, 00h, 8Eh, 17h, 11h, 06h, 8Ah, 17h, 02h, 17h, 17h, 01h, 8Ah, 17h, 11h, 06h, 8Bh, 17h, 00h, 85h, 17h, 8Dh, 00h, 8Ah, 17h, 03h, 13h, 07h, 17h, 17h, 00h, 8Ah, 17h, 10h, 17h, 17h, 04h, 8Ah, 17h, 00h, 17h, 17h, 13h, 07h, 03h, 85h, 17h, 13h, 01h, 04h, 85h, 17h, 8Dh, 00h, 89h, 17h, 01h, 14h, 00h, 10h, 03h, 17h, 00h, 07h, 89h, 17h, 11h, 07h, 13h, 06h, 89h, 17h, 13h, 00h, 17h, 03h, 04h, 00h, 14h, 02h, 82h, 17h, 13h, 01h, 04h, 16h, 86h, 17h, 8Dh, 00h, 89h, 17h, 02h, 82h, 17h, 14h, 00h, 00h, 02h, 8Ah, 17h, 14h, 14h, 8Ah, 17h, 01h, 00h, 00h, 14h, 82h, 17h, 01h, 06h, 13h, 01h, 04h, 16h, 88h, 17h, 8Dh, 00h, 89h, 17h, 02h, 84h, 17h, 14h, 00h, 02h, 95h, 17h, 01h, 00h, 14h, 84h, 17h, 01h, 00h, 04h, 16h, 8Ah, 17h, 8Dh, 00h, 89h, 17h, 02h, 86h, 17h, 14h, 02h, 93h, 17h, 01h, 14h, 86h, 17h, 01h, 16h, 8Ch, 17h, 8Dh, 00h, 89h, 17h, 10h, 06h, 0A3h, 17h, 11h, 04h, 8Dh, 17h, 8Dh, 00h, 8Ah, 17h, 10h, 07h, 0A1h, 17h, 13h, 00h, 16h, 8Dh, 17h, 8Dh, 00h, 8Ah, 17h, 15h, 02h, 0A1h, 17h, 01h, 00h, 8Eh, 17h, 8Dh, 00h, 8Bh, 17h, 15h, 02h, 9Fh, 17h, 01h, 16h, 10h, 06h, 8Dh, 17h, 8Dh, 00h, 8Ch, 17h, 15h, 02h, 07h, 9Bh, 17h, 13h, 01h, 16h, 17h, 15h, 02h, 8Dh, 17h, 8Dh, 00h, 8Dh, 17h, 15h, 00h, 07h, 99h, 17h, 13h, 00h, 16h, 82h, 17h, 00h, 8Dh, 17h, 8Dh, 00h, 8Eh, 17h, 15h, 00h, 02h, 97h, 17h, 01h, 00h, 16h, 17h, 17h, 13h, 00h, 14h, 8Dh, 17h, 0FFh, 00h, 0F0h, 00h, 80h  ; eof

;------------------------------
