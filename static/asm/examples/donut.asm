; ПОНЧИК 3D для Радио-86РК (32 КБ, монитор mon32, без цвета).
; Автор: А. Дёмин, 2026.
; Заявка с форума nedoPC: «ПРИЖЕТ! сделай 3D-пончик».
;
; Две сцены, по кругу:
;   1. Пончик из букв, как в знаменитой программе donut.c (Andy Sloane,
;      2006). Всё считается на ходу: около 1000 точек тора в кадре, поворот
;      вокруг двух осей, свет.
;   2. Пончик с глазурью и посыпкой: кувыркается, меняет глазурь и свет
;      на ходу, а потом его съедают.
; Пробел: следующая сцена. Любая другая клавиша: выход в монитор.
;
; Графика: символы 00h-17h знакогенератора рисуют четверти клетки, и код
; символа совпадает с маской четвертей:
;     01h | 02h
;     ----+----
;     10h | 04h
; ВГ75 перепрограммирован на 36 строк по 8 линий, чтобы не было щелей.
; Кадр рисуется в невидимом буфере, буферы переключаются адресом ПДП.
;
; Как устроена каждая сцена, написано в её начале.
;
; Память: программа до 3A00h, выше таблицы сцены, 6000h и 6B00h: два буфера
; экрана, с 7700h таблицы (экран монитора не показывается), 7F00h:
; переменные и стек.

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
mon_screen  equ 76D0h

row_len     equ 78
screen_rows equ 36
screen_len  equ screen_rows * row_len

buf_a       equ 6000h
buf_b       equ 6B00h
buf_delta   equ buf_b - buf_a
boot_stack  equ 6000h   ; пока виден экран монитора
stack       equ 8000h

sin_tab     equ 7700h   ; sin(i * 2pi / 256) * 63
quick       equ 7800h   ; x * x / 128, x со знаком

; Сцена 1
ring_now    equ 3A00h   ; кольца текущего кадра
waves       equ 3C00h   ; 36 страниц: sin * M * 2, M = 0..35
row_low     equ 7900h   ; 3 / 16 строки + 128 -> адрес строки
row_high_a  equ 7A00h
row_high_b  equ 7B00h
columns     equ 7C00h   ; четверть столбца + 128 -> столбец
letters_tab equ 7D00h   ; яркость + 128 -> буква

; Сцена 2
texture     equ 4000h   ; 32 страницы: v вокруг трубки, u вдоль кольца;
                        ; материал * 32
side_light  equ 7900h   ; u -> свет вдоль кольца, 0..15
tube_cos    equ 7A00h   ; v + 40h -> номер косинуса * 16
top_light   equ 7B00h   ; v + 40h -> свет вдоль оси
products    equ 7C00h   ; косинус * 16 + свет вдоль кольца -> их произведение
ramps       equ 7D00h   ; материал * 32 + свет -> символ
masks       equ 7E00h   ; четверти -> маска: правая, левая, то же вверх дном

            org 0
            section donut

start:
            lxi sp, boot_stack
            xra a
            sta started
            call release_key
            lxi h, text_boot
            call print
            mvi b, 60
            call hold

            lxi sp, stack
            lxi h, buf_a
            lxi b, 7600h - buf_a
            call zero
            lxi h, buf_b
            shld front
            lxi h, buf_a
            shld back
            call setup_video
            mvi a, 1
            sta started
            call build_sine
            call build_quick
            xra a
            sta scene

main_loop:
            lxi sp, stack
            call clear_both
            lxi h, text_keys        ; под подписью, видна всё время
            mvi b, caption_row + 2
            call put_text
            lda scene
            xri 1
            sta scene
            lxi h, main_loop
            push h
            jnz letters
            jmp glaze

; ------------------------------------------------------------ экран ---

; Пустой экран и пустой невидимый буфер.
clear_both:
            lxi h, 0
            call fill_back
            call present
            lxi h, 0
; Заполняет невидимый буфер парой байтов HL.
fill_back:
            mvi a, screen_len / 2 / 26
; То же, но только первые A полос по 52 байта (3 полосы = 2 строки).
fill_part:
            push psw
            push h
            mov l, a
            mvi h, 0
            dad h
            dad h
            mov d, h
            mov e, l                ; A * 4
            dad h
            mov b, h
            mov c, l                ; A * 8
            dad h
            dad h                   ; A * 32
            dad b
            dad b                   ; A * 48
            dad d
            xchg
            lhld back
            dad d
            pop d
            pop psw
; Заполняет A * 52 байта перед адресом HL парой байтов DE.
fill_area:
            shld fill_end + 1
            lxi h, 0
            dad sp
            shld saved_sp
fill_end:   lxi sp, 0
            xchg
@loop:
            push h / push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h
            dcr a
            jnz @loop
            lhld saved_sp
            sphl
            ret

; Показывает невидимый буфер, не чаще раза в два кадра, и меняет буферы
; местами.
present:
            call sync2
            lhld back
            call set_base
            lhld front
            xchg
            lhld back
            shld front
            xchg
            shld back
            ret

; ВГ75: 78 символов, 36 строк, 3 строки обратного хода, 8 линий в строке.
; ВТ57: канал 2 с автозагрузкой, буфер front.
setup_video:
            lxi h, vg75_cmd
            mvi m, 0
            dcx h
            mvi m, row_len - 1
            mvi m, (2 << 6) | (screen_rows - 1)
            mvi m, 77h
            mvi m, 13h              ; бит 7 = 0: счётчик линий без сдвига
            inx h
            mvi m, 27h
            mvi m, 80h              ; курсор за пределы экрана
            dcx h
            mvi m, 0FFh
            mvi m, 0FFh
            inx h
            mvi m, 0A0h             ; разрешить бит IR
            lhld front
            mvi a, 80h
            call set_dma
            mvi a, 0A4h
            sta dma_mode
            ret

; Начальный адрес ПДП := HL. Запись режима сбрасывает триггер байтов ВТ57.
; Счётчик тоже пишется каждый раз: после включения посреди кадра он не
; совпадает с кадром, и картинка съезжает по кругу.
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

; Ждёт обратного хода через два кадра после предыдущего (или следующего,
; если рисование заняло больше).
sync2:
            lda vg75_cmd            ; рисовали дольше кадра?
            ani 20h
            cz wait_vblank
            jmp wait_vblank

; Ждёт начала следующего обратного хода.
sync1:
            lda vg75_cmd            ; сбросить старый IR
wait_vblank:
            push b
            lxi b, 2500             ; не зависать, если IR нет
@loop:
            lda vg75_cmd
            ani 20h
            jnz @done
            dcx b
            mov a, b
            ora c
            jnz @loop
@done:
            pop b
; Нажата клавиша? Кадр рисуется долго, поэтому проверяется и по ходу
; рисования, иначе короткое нажатие потеряется. Портит A.
poll_keys:
            xra a
            sta kbd_cols
            lda kbd_rows
            cpi 0FFh
            rz
            mvi a, 7Fh              ; пробел?
            sta kbd_cols
            lda kbd_rows
            ral
            jc exit
            call release_key
            lda started             ; на экране монитора пропускать нечего
            ora a
            rz
            jmp main_loop

exit:
            di
            lxi sp, boot_stack
            call release_key
            ; экран монитора занят таблицами сцен, а коды F0h-FFh в них
            ; остановили бы ПДП посреди кадра
            lxi h, mon_screen
            lxi b, 30 * 78
            call zero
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

; Ждёт B кадров.
hold:
            call sync1
            dcr b
            jnz hold
            ret

; Печатает строку HL через монитор по букве.
print:
            mov a, m
            ora a
            rz
            inx h
            mov c, a
            push h
            call putc
            call sync1
            pop h
            mov a, m
            cpi ' '
            cnz click
            jmp print

; Подпись HL (колонка, текст, 0) в строке caption_row обоих буферов.
caption_row equ 33
put_caption:
            mvi b, caption_row
; То же в строке B.
put_text:
            push h
            lxi h, buf_a
            lxi d, row_len
@row:
            dad d
            dcr b
            jnz @row
            pop d
            ldax d
            inx d
            mov c, a
            dad b                   ; B = 0
@loop:
            ldax d
            ora a
            rz
            inx d
            mov m, a
            push h
            lxi b, buf_delta
            dad b
            mov m, a
            pop h
            inx h
            jmp @loop

; Очищает строку подписи в обоих буферах.
clear_caption:
            lxi h, buf_a + caption_row * row_len
            lxi b, row_len
            call zero
            lxi h, buf_b + caption_row * row_len
            lxi b, row_len
; Обнуляет BC байт с адреса HL.
zero:
            mvi m, 0
            inx h
            dcx b
            mov a, b
            ora c
            jnz zero
            ret

; Новая подпись HL вместо старой.
caption:
            push h
            call clear_caption
            pop h
            jmp put_caption

; ---------------------------------------------------------------- звук ---

; Четыре полупериода тона, чем больше A, тем ниже.
blip:
            adi 6
            mov c, a
            mvi b, 2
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

click:
            push b
            mvi a, 4
            call blip
            pop b
            ret

; Нота на каждом втором кадре.
beat:
            lda step
            inr a
            sta step
            mov b, a
            ani 1
            rnz
            mov a, b
            rrc
            ani 15
            mov e, a
            mvi d, 0
            lxi h, tune
            dad d
            mov a, m
            ora a
            rz
            jmp blip
tune:       db 50, 0, 40, 33, 0, 40, 33, 25, 44, 0, 37, 29, 0, 37, 29, 22

; Шум из B отрезков, каждый около 200 тактов.
noise:
            call random
            mov a, h
            ora a
            di
            jm @wait
            ei
@wait:
            mvi a, 6
@delay:
            dcr a
            jnz @delay
            dcr b
            jnz noise
            di
            ret
; ---------------------------------------------------------- арифметика ---

; A = B * C / 64, оба со знаком и не больше 63 по модулю
smul:
            mvi h, HIGH(quick)
            mov a, b
            add c
            mov l, a
            mov e, m
            mov a, b
            sub c
            mov l, a
            mov a, e
            sub m
            ; деление на 2 со знаком
            mov e, a
            ral
            mov a, e
            rar
            ret
; HL = случайное число (xorshift 7, 9, 8)
random:
            lhld seed
            mov a, h
            rar
            mov a, l
            rar
            xra h
            mov h, a
            mov a, l
            rar
            mov a, h
            rar
            xra l
            mov l, a
            xra h
            mov h, a
            shld seed
            ret

; ------------------------------------------------------------ таблицы ---

; Полный период синуса из четверти.
build_sine:
            lxi h, quarter_sin
            lxi d, sin_tab
            mvi b, 65
@up:
            mov a, m                ; 0..64
            stax d
            inx h
            inr e
            dcr b
            jnz @up
            lxi h, quarter_sin + 63
            mvi b, 63
@down:
            mov a, m                ; 65..127
            stax d
            dcx h
            inr e
            dcr b
            jnz @down
            lxi h, sin_tab
@minus:
            mov a, m                ; 128..255
            cma
            inr a
            stax d
            inr l
            inr e
            jnz @minus
            ret

; quick[x] = quick[-x] = (x * x + 64) / 128, x = 0..128
build_quick:
            lxi h, 64               ; x * x + 64
            lxi b, quick
            mvi e, 1                ; 2 * x + 1
@next:
            push h
            dad h
            mov a, h
            pop h
            stax b
            mov d, c
            push psw
            mov a, c
            cma
            inr a
            mov c, a
            pop psw
            stax b
            mov c, d
            mvi d, 0
            dad d
            inr e
            inr e
            inr c
            mov a, c
            cpi 129
            jnz @next
            ret

; --------------------------------------------------- поворот и свет ---
;
; Кольцо наклонено на turn_a вокруг горизонтали, потом повёрнуто на turn_b
; в плоскости экрана (x вправо, y вниз, z к зрителю):
;   ось кольца      N = ( sin a sin b, -sin a cos b, cos a)
;   направление u=0 U = (-cos a sin b,  cos a cos b, sin a)
;   направление u=64 V = (cos b, sin b, 0)
; Точка тора с углами u, v: кольцо * (U cos u + V sin u) плюс трубка
; * (cos v * (U cos u + V sin u) + sin v * N). Нормаль к поверхности это
; вторая скобка, и свет в точке:
;   sin v * (N, L) + cos v * ((U, L) cos u + (V, L) sin u)

light_x     equ -28                 ; свет слева, сверху и спереди
light_y     equ -32
light_z     equ 46

; Считает синусы, axis_x, axis_y, axis_light и волны света вдоль кольца.
turn_ring:
            mvi h, HIGH(sin_tab)
            lda turn_a
            mov l, a
            mov a, m
            sta sin_a
            mov a, l
            adi 64
            mov l, a
            mov a, m
            sta cos_a
            lda turn_b
            mov l, a
            mov a, m
            sta sin_b
            mov a, l
            adi 64
            mov l, a
            mov a, m
            sta cos_b

            mov b, a                ; axis_y = -sin a * cos b
            lda sin_a
            mov c, a
            call smul
            cma
            inr a
            sta axis_y
            lda sin_b               ; axis_x = sin a * sin b
            mov b, a
            call smul
            sta axis_x

            ; light_p = sin b * light_x - cos b * light_y
            lda sin_b
            mov b, a
            mvi c, light_x & 0FFh
            call smul
            mov d, a
            lda cos_b
            mov b, a
            mvi c, light_y & 0FFh
            call smul
            mov e, a
            mov a, d
            sub e
            sta light_p
            ; light_v = (V, L) = cos b * light_x + sin b * light_y
            mvi c, light_x & 0FFh
            call smul
            mov d, a
            lda sin_b
            mov b, a
            mvi c, light_y & 0FFh
            call smul
            add d
            sta light_v
            ; axis_light = (N, L) = sin a * light_p + cos a * light_z
            lda light_p
            mov b, a
            lda sin_a
            mov c, a
            call smul
            mov d, a
            lda cos_a
            mov b, a
            mvi c, light_z
            call smul
            add d
            sta axis_light
            ; (U, L) = sin a * light_z - cos a * light_p
            lda cos_a
            mov b, a
            lda light_p
            mov c, a
            call smul
            mov d, a
            lda sin_a
            mov b, a
            mvi c, light_z
            call smul
            sub d
            mov b, a
            lda light_v
            mov c, a
            call polar
            sta light_phase
            mov a, b
            sta light_amp
            ret

; Складывает две волны в одну:
;   B * cos t + C * sin t = амплитуда * sin(t + фаза)
; Возвращает фазу в A и амплитуду в B. Фаза подбирается по биту.
polar:
            mov a, b
            ora a
            mvi e, 0
            jp @right
            cma
            inr a
            mov b, a
            mov a, c
            cma
            inr a
            mov c, a
            mvi e, 128
@right:
            mov h, b
            mov l, c
            shld polar_v            ; и polar_u за ним
            mov a, e
            sta polar_half
            mvi d, 0                ; фаза
            mvi a, 64
@bit:
            sta polar_bit
            add d
            sta polar_try
            call @project           ; u * cos - v * sin
            jm @skip
            lda polar_try
            mov d, a
@skip:
            lda polar_bit
            rrc
            jnc @bit

            ; амплитуда = v * cos + u * sin
            mov a, d
            adi 192                 ; u * cos(t + 192) - v * sin(t + 192)
            call @project           ;   = u * sin t + v * cos t
            mov b, a
            mov a, d
            mov c, a
            lda polar_half
            add c
            ret
@project:
            mvi h, HIGH(sin_tab)
            mov l, a
            mov b, m
            adi 64
            mov l, a
            mov a, m
            sta polar_cos
            lda polar_v
            mov c, a
            call smul
            push psw
            lda polar_cos
            mov b, a
            lda polar_u
            mov c, a
            call smul
            pop b
            sub b
            ret

; ---------------------------------------------------- пончик из букв ---
;
; Тор складывается из 30 колец, по одному на каждый угол v вокруг трубки.
; Кольцо на экране это эллипс: и x, и y бегут вдоль него по синусу, у
; каждого своя амплитуда и фаза, свет тоже. Поэтому в цикле по точкам нет
; умножений: амплитуда выбирает страницу таблицы waves, фаза место в ней.
;
; Z-буфера тоже нет. Точка видна, если нормаль смотрит на зрителя:
;   sin v * cos a + cos v * sin a * cos u > 0
; то есть на каждом кольце видна одна дуга с серединой в u = 0 или 128.
; Сначала рисуется дальняя половина тора (u = 64..192), поверх неё ближняя.

letters:
            call build_letters
            lxi h, text_letters
            call caption
            mvi a, 30
            sta turn_a
            xra a
            sta turn_b
            mvi a, letter_frames
            sta frames
@frame:
            call draw_letters
            call present
            call beat
            lxi h, turn_a
            mov a, m
            adi 6
            mov m, a
            lxi h, turn_b
            mov a, m
            adi 3
            mov m, a
            lxi h, frames
            dcr m
            jnz @frame
            ret
letter_frames equ 130

build_letters:
            ; waves[M][t] = 2 * M * sin t
            lxi b, waves            ; B = страница, C = t
            mvi d, 0                ; M
@wave:
            mvi h, HIGH(sin_tab)
            mov l, c
            mov a, m
            mov e, a
            add d
            mvi h, HIGH(quick)
            mov l, a
            mov a, d
            sub e
            mov e, m
            mov l, a
            mov a, e
            sub m
            stax b
            inr c
            jnz @wave
            inr b
            inr d
            mov a, d
            cpi 36
            jnz @wave

            ; строки: 17 посередине, 3 / 16 строки на единицу
            lxi d, buf_a + row_len  ; строка 1
            lxi b, 8 * 256 + 128 - 85   ; B = остаток, C = i
@row:
            mvi h, HIGH(row_low)
            mov l, c
            mov m, e
            inr h
            mov m, d
            inr h
            mov a, d
            adi HIGH(buf_delta)
            mov m, a
            inr c
            mov a, b
            adi 3
            mov b, a
            cpi 16
            jc @row
            sui 16
            mov b, a
            lxi h, row_len
            dad d
            xchg
            mov a, d
            cpi HIGH(buf_a + 33 * row_len)
            jnz @row
            mov a, e
            cpi LOW(buf_a + 33 * row_len)
            jnz @row

            ; столбцы: (i - 2) / 4 + 39 - 32, точка шириной в две клетки
            lxi h, columns
@column:
            mov a, l
            sui 2
            rrc
            rrc
            ani 3Fh
            adi 7
            mov m, a
            inr l
            jnz @column

            ; буквы: на тёмной стороне точка, на светлой 12 ступеней
            lxi h, letters_tab
@dark:
            mvi m, '.'
            inr l
            mov a, l
            cpi 128 + 4
            jnz @dark
            lxi d, light_letters
            mvi c, 11
@letter:
            ldax d
            inx d
            mvi b, 5
@same:
            mov m, a
            inr l
            dcr b
            jnz @same
            dcr c
            jnz @letter
@bright:
            mvi m, '@'
            inr l
            jnz @bright
            ret
light_letters: db ",-:;=+!*#$@"

draw_letters:
            lxi h, 0
            mvi a, 48               ; строки 0..31
            call fill_part
            lda back + 1            ; строки видимого буфера или другого
            cpi HIGH(buf_a)
            mvi a, HIGH(row_high_a)
            jz @buffer
            inr a
@buffer:
            sta point_high + 1

            call turn_ring
            ; x: -cos a * sin b, cos b
            lda sin_b
            mov b, a
            lda cos_a
            mov c, a
            call smul
            cma
            inr a
            mov b, a
            lda cos_b
            mov c, a
            call polar
            sta x_phase
            mov a, b
            sta x_amp
            ; y: cos a * cos b, sin b
            lda cos_b
            mov b, a
            lda cos_a
            mov c, a
            call smul
            mov b, a
            lda sin_b
            mov c, a
            call polar
            sta y_phase
            mov a, b
            sta y_amp

            ; дальше sin a >= 0: иначе u отсчитывается с другой стороны
            lda sin_a
            ora a
            jp @front
            cma
            inr a
            sta sin_a
            lxi h, x_phase
            mvi c, 3                ; x_phase, y_phase, light_phase
@turn:
            mov a, m
            xri 128
            mov m, a
            inx h
            dcr c
            jnz @turn
@front:

            ; дуга, амплитуды и сдвиги каждого кольца
            lxi h, rings
            lxi d, ring_now
            mvi a, ring_count
@prepare:
            sta rings_left
            push d
            call prepare_ring       ; HL -> следующее кольцо
            pop d
            push h
            lxi h, ring_width
            mvi b, ring_size
@keep:
            mov a, m
            stax d
            inx h
            inx d
            dcr b
            jnz @keep
            pop h
            lda rings_left
            dcr a
            jnz @prepare

            mvi a, 128              ; дальняя половина, потом ближняя
            call @half
            xra a
@half:
            sta half
            lxi h, ring_now
            mvi a, ring_count
@ring:
            sta rings_left
            call poll_keys
            push h
            call draw_ring
            pop h
            lxi d, ring_size
            dad d
            lda rings_left
            dcr a
            jnz @ring
            ret

; Кольцо HL (sin v, cos v, радиус, высота) -> ring_width и дальше.
prepare_ring:
            mov b, m                ; sin v
            inx h
            mov d, m                ; cos v
            inx h
            mov e, m                ; радиус
            inx h
            mov a, m                ; высота
            sta ring_high
            inx h
            push h
            mov a, e
            sta ring_radius
            mov a, b
            sta ring_sin
            mov a, d
            sta ring_cos
            xra a
            sta ring_width
            lda cos_a
            mov c, a
            call smul
            sta facing              ; sin v * cos a
            mov b, d
            lda sin_a
            mov c, a
            call smul               ; cos v * sin a
            mvi c, 0                ; середина дуги
            ora a
            jp @centre
            cma
            inr a
            mvi c, 128
@centre:
            inr a
            ora a
            rar                     ; амплитуда -> страница
            adi HIGH(waves)
            mov h, a
            mov a, c
            sta ring_centre
            lda facing
            mov b, a
            mvi l, 64
            add m
            dcr a
            jm @done                ; кольцо отвернулось целиком
            mvi l, 192
            mov a, m
            add b
            mvi e, 128
            dcr a
            jp @arc                 ; видно целиком
            ; самый большой угол E, в котором ещё видно
            lxi d, 64 * 256
@bit:
            mov a, e
            add d
            mov c, a
            adi 64
            mov l, a
            mov a, m
            add b
            dcr a
            jm @skip
            mov e, c
@skip:
            mov a, d
            ora a
            rar
            mov d, a
            jnz @bit
@arc:
            mov a, e
            sta ring_width

            ; чем меньше кольцо, тем реже точки
            lda ring_radius
            mov b, a
            cpi 27
            mvi a, 3
            jnc @step
            mvi a, 4
@step:
            sta ring_step
            lda x_amp
            mov c, a
            call smul
            adi HIGH(waves)
            sta x_page
            lda y_amp
            mov c, a
            call smul
            adi HIGH(waves)
            sta y_page
            lda ring_high
            mov b, a
            lda axis_x
            mov c, a
            call smul
            adi 128
            sta x_shift
            lda axis_y
            mov c, a
            call smul
            adi 128
            sta y_shift
            ; свет
            lda ring_sin
            mov b, a
            lda axis_light
            mov c, a
            call smul
            adi 128
            sta light_shift
            lda light_phase
            mov d, a
            lda ring_cos
            ora a
            jp @lit
            cma
            inr a
            mov b, a
            mov a, d
            xri 128
            mov d, a
            mov a, b
@lit:
            mov b, a
            mov a, d
            sta light_now
            lda light_amp
            mov c, a
            call smul
            ora a
            rar
            adi HIGH(waves)
            sta light_wave
@done:
            pop h
            ret

; Рисует видимую в половине half часть кольца, HL = его запись.
draw_ring:
            mov a, m                ; полуширина дуги
            ora a
            rz
            mov e, a
            inx h
            mov c, m                ; её середина
            inx h
            lda half
            cmp c
            mov a, e
            jnz @other
            cpi 65
            jc @narrow
            mvi a, 64
@narrow:
            mov e, a
            mov a, c
            sub e
            mov d, a                ; начало
            mov a, e
            add a                   ; длина
            mov e, a
            push d
            call load_ring
            pop d
            jmp draw_arc
@other:
            sui 64                  ; только концы дуги, по бокам
            rz
            rc
            mov e, a                ; длина концов
            lda half
            sui 64
            mov d, a
            push d
            call load_ring
            pop d
            push d
            call draw_arc
            pop d
            lda half
            adi 64
            sub e
            mov d, a

; Рисует дугу: D = начало, E = длина.
draw_arc:
            mov a, e
            dcr a
arc_round:  adi 0                   ; неполный шаг считается за целый
            sta arc_left
            lda x_phase
            add d
            mov e, a
            lda y_phase
            add d
            mov c, a
arc_light:  mvi a, 0
            add d
            mov l, a
arc_y_page: mvi b, 0
arc_x_page: mvi d, 0
            ; свет один на шесть точек
light_page: mvi h, 0
            mov a, m
light_base: adi 0
            mov h, l                ; место в волне света
            mov l, a
            mov a, h
            mvi h, HIGH(letters_tab)
chunk_1:    adi 8
            sta light_next + 1
            mov a, m
            sta point_char + 1
            ; где кончаются эти точки
            lda arc_left
chunk_2:    sui 8
            jc arc_tail
            sta arc_left
chunk_3:    mvi a, 8
arc_go:
            add e
            sta point_end + 1
point_loop:
            ldax d
x_base:     adi 0
            mov l, a
            mvi h, HIGH(columns)
            mov a, m
            sta point_column + 1
            ldax b
y_base:     adi 0
            mov l, a
            mvi h, HIGH(row_low)
            mov a, m
point_high: mvi h, 0
            mov h, m
point_column: adi 0
            mov l, a
            jnc point_char
            inr h
point_char: mvi a, 0
            mov m, a
            inx h
            mov m, a
            mov a, c
point_step_1: adi 2
            mov c, a
            mov a, e
point_step_2: adi 2
            mov e, a
point_end:  cpi 0
            jnz point_loop
light_next: mvi l, 0
            lda arc_left
            ora a
            jnz light_page
            ret
arc_tail:
            ; осталось меньше шести точек
            xra a
            mov h, a
            lda arc_left
            mov l, a
            xra a
            sta arc_left
arc_count:
            mov a, l
point_step_3: sui 2
            jc arc_counted
            mov l, a
            mov a, h
point_step_4: adi 2
            mov h, a
            jmp arc_count
arc_counted:
            mov a, h
            ora a
            jnz arc_go
            ret

; Вписывает остаток записи HL в команды draw_arc.
load_ring:
            mov a, m
            sta point_step_1 + 1
            sta point_step_2 + 1
            sta point_step_3 + 1
            sta point_step_4 + 1
            sta arc_round + 1
            mov b, a
            add a
            add b
            add a                   ; шесть точек
            sta chunk_1 + 1
            sta chunk_2 + 1
            sta chunk_3 + 1
            inx h
            mov a, m
            sta arc_x_page + 1
            inx h
            mov a, m
            sta arc_y_page + 1
            inx h
            mov a, m
            sta x_base + 1
            inx h
            mov a, m
            sta y_base + 1
            inx h
            mov a, m
            sta light_page + 1
            inx h
            mov a, m
            sta light_base + 1
            inx h
            mov a, m
            sta arc_light + 1
            ret

; ------------------------------------------------ пончик с глазурью ---
;
; Если крутить тор вокруг его оси, силуэт не меняется, меняется только
; рисунок на поверхности. Поэтому для 16 наклонов (0..90 градусов) в
; программе лежат карты: какая точка поверхности (u, v) видна в каждой
; клетке. Хранится правая половина, левая зеркальна. Наклоны от 90 до 360
; градусов получаются из тех же карт отражением и сменой знаков u и v.
;
; Карта не хранит ни света, ни рисунка. Для каждой клетки каждого кадра:
;   свет    = cos v * side_light[u] + top_light[v]
;   символ  = ramps[texture[v][u + поворот] | свет]
; Клетки на краю силуэта после этого обрезаются маской из четвертей.

glaze:
            call build_glaze
            lxi h, ramps_vanilla
            call set_ramps
            xra a
            sta spin
            sta crumbs_on
            sta sway_step
            mvi a, 4
            sta tilt

            ; падает сверху и подпрыгивает
            lxi h, drop
@drop:
            mov a, m
            cpi 80h
            jz @landed
            sta lift
            push h
            ora a
            mvi b, 40
            cz noise                ; удар
            call glaze_frame
            pop h
            inx h
            jmp @drop
@landed:
            xra a
            sta lift

            lxi h, text_vanilla
            call caption
            mvi b, 26
            call spin_frames
            lxi h, ramps_choco
            lxi d, text_choco
            call flip
            lxi h, ramps_sugar
            lxi d, text_sugar
            call flip
            lxi h, ramps_vanilla
            lxi d, text_bite
            call flip

            ; восемь укусов справа: туда смотрит u = поворот + 64
            ; через 8 кадров по 4, середина укуса на 16 дальше начала
            lda spin
            adi 64 + 32 - 16
            sta bite_start
            xra a
@bite:
            sta bite_no
            mvi b, 8
            call spin_frames
            lda bite_no
            call bite
            mvi b, 130
            call noise
            lda bite_no
            inr a
            cpi 8
            jnz @bite

            lxi h, text_end
            call caption
            mvi b, 14
            call spin_frames
            lxi h, text_author      ; на месте съеденного пончика
            mvi b, 17
            call put_text
            mvi b, 150
            jmp hold

drop:       db -30 & 255, -27 & 255, -22 & 255, -15 & 255, -6 & 255, 0
            db -5 & 255, -8 & 255, -9 & 255, -8 & 255, -5 & 255, 0
            db -2 & 255, -3 & 255, -2 & 255, 0, 80h

; B кадров: пончик крутится и чуть покачивается.
spin_frames:
            push b
            lxi h, sway_step
            mov a, m
            inr m
            rrc
            rrc
            ani 7
            mov e, a
            mvi d, 0
            lxi h, sway
            dad d
            mov a, m
            sta tilt
            call glaze_frame
            pop b
            dcr b
            jnz spin_frames
            ret
sway:       db 4, 5, 6, 7, 7, 6, 5, 4

; Полный кувырок. Пока видно дно, глазурь меняется на HL, подпись на DE.
flip:
            push d
            push h
@over:
            call glaze_frame
            lxi h, tilt
            inr m
            mov a, m
            cpi 30
            jnz @over
            pop h
            call set_ramps
            pop h
            call caption
@back:
            call glaze_frame
            lxi h, tilt
            inr m
            mov a, m
            cpi 60
            jnz @forward
            xra a
            mov m, a
            sta sway_step
@forward:
            cpi 4                   ; отсюда начинается sway
            jnz @back
            mvi b, 26
            jmp spin_frames

; Один кадр с картой tilt, поворотом spin и подъёмом lift.
glaze_frame:
            lxi h, 0
            mvi a, 48               ; строки 0..31
            call fill_part
            call glaze_light
            call draw_glaze
            call draw_crumbs
            call present
            call beat
            lxi h, spin
            mov a, m
            adi 4
            mov m, a
            ret

glaze_light:
            lda tilt
            mov e, a
            mvi d, 0
            lxi h, tilt_angles
            dad d
            mov a, m
            sta turn_a
            xra a
            sta turn_b
            call turn_ring

            ; side_light[u + поворот] = (свет + 64) / 8, шаг u = 8
            lda light_phase
            sta wave_at
            lda light_amp
            mov c, a
            lda spin
            mov e, a
            mvi d, HIGH(side_light)
            mvi b, 32
@side:
            push b
            push d
            lxi h, wave_at
            mov a, m
            adi 8
            mov m, a
            sui 8
            mvi h, HIGH(sin_tab)
            mov l, a
            mov b, m
            call smul
            adi 64
            rrc
            rrc
            rrc
            ani 0Fh
            pop d
            stax d
            inr e
            stax d
            inr e
            stax d
            inr e
            stax d
            inr e
            stax d
            inr e
            stax d
            inr e
            stax d
            inr e
            stax d
            inr e
            pop b
            dcr b
            jnz @side

            ; top_light[v] = 16 + sin v * axis_light * 14
            lda axis_light
            mov c, a
            mvi d, 4                ; середина v = 0
            lxi h, top_light + 40h
@top:
            push h
            mvi h, HIGH(sin_tab)
            mov l, d
            mov b, m
            call smul
            push b
            mov b, a
            mvi c, 14
            call smul
            pop b
            adi 16
            pop h
            mov m, a
            inr l
            mov a, d
            adi 8
            mov d, a
            cpi 4
            jnz @top
            ret

add_m       equ 86h
sub_m       equ 96h

; Рисует карту для наклона tilt.
;   0..14   карта tilt как есть
;   15..29  карта 30 - tilt вверх дном, v -> -v
;   30..44  карта tilt - 30, v -> -v, u -> 128 - u
;   45..59  карта 60 - tilt вверх дном, u -> 128 - u
draw_glaze:
            lda tilt
            lxi b, 0                ; B: v наоборот, C: вверх дном
            mvi d, 0                ; u наоборот
            cpi 30
            jc @first
            sui 30
            mvi b, 1
            mvi d, 1
@first:
            cpi 16
            jc @upright
            mov e, a
            mvi a, 30
            sub e
            mvi c, 1
            mov e, a
            mov a, b
            xri 1
            mov b, a
            mov a, e
@upright:
            add a
            mov l, a
            mvi h, 0
            push d
            lxi d, map_list
            dad d
            pop d
            mov a, m
            inx h
            mov h, m
            mov l, a
            shld map_ptr

            ; знаки u и v
            mov a, d
            sta u_back
            ora a
            mvi a, add_m
            jz @u
            mvi a, sub_m
@u:
            sta step_u
            mov a, b
            sta v_back
            ora a
            mvi a, add_m
            jz @v
            mvi a, sub_m
@v:
            sta step_v
            lda spin
            add a
            sta left_u_1 + 1

            ; первая строка: lift, или 31 + lift и дальше вверх
            mov a, c
            ora a
            lda lift
            jnz @bottom
            sta row_y
            lxi h, row_len
            mvi a, LOW(masks)
            jmp @direction
@bottom:
            adi 31
            sta row_y
            lxi h, -row_len & 0FFFFh
            mvi a, LOW(masks) + 32
@direction:
            shld row_delta
            sta mask_set + 1
            mov a, h
            ani 2
            sta row_up              ; 0 вниз, 2 вверх

            ; адрес середины строки row_y; выше экрана он не нужен, но
            ; считается дальше прибавлением
            lda row_y
            mov e, a
            ral
            sbb a
            mov d, a                ; DE = row_y со знаком
            call row_offset
            lxi b, 39
            dad b
            xchg
            lhld back
            dad d
            shld row_addr

            lxi h, 0
            dad sp
            shld saved_sp
            mvi a, 32
@row:
            sta rows_left
            call poll_keys
            call draw_row
            lhld row_delta
            xchg
            lhld row_addr
            dad d
            shld row_addr
            lxi h, row_y
            inr m
            lda row_up
            cma
            inr a
            add m
            mov m, a
            lda rows_left
            dcr a
            jnz @row
            ret

; Строка карты map_ptr.
draw_row:
            lhld map_ptr
            xchg
            ldax d
            inx d
            cpi 0FFh
            jz row_empty
            mov c, a                ; свободные клетки от середины
            mvi b, 0
            ldax d
            inx d
            mov l, a
            mvi h, 0
            dad d
            shld map_ptr
            lda row_y
            cpi 32
            rnc                     ; за экраном

            lhld row_addr
            dad b
            shld edge_right
            lhld row_addr
            mov a, l
            sub c
            mov l, a
            mov a, h
            sbi 0
            mov h, a
            shld left_side + 1
            dcx h
            shld edge_left

            ldax d                  ; число клеток
            inx d
            mov l, a
            ldax d                  ; u
            inx d
            mov b, a
            lda u_back
            ora a
            jz @u
            mvi a, 128
            sub b
            mov b, a
@u:
            lda spin
            add b
            mov b, a
            ldax d                  ; v
            mov c, a
            lda v_back
            ora a
            jz @v
            mvi a, 31
            sub c
            mov c, a
@v:
            mvi a, HIGH(texture)
            ora c
            mov c, a
            ; DE = место v, шаги за ним
            mov a, l
            add e
            sta cells_end + 1
            lhld edge_right
            mov a, l
            sub e
            mov l, a
            mov a, h
            sbb d
            mov h, a
            shld right_side + 1
            ; левая половина пишется через стек, справа налево
left_side:  lxi sp, 0
            jmp cell
next_cell:
            ldax d
            mvi h, HIGH(book)
            mov l, a
            mov a, b
step_u:     add m
            mov b, a
            inr h
            mov a, c
step_v:     add m
            ani 1Fh
            ori HIGH(texture)
            mov c, a
cell:
            ; справа u = B
            mov l, b
            mvi h, HIGH(side_light)
            mov a, m
            mov l, c
            inr h
            ora m                   ; tube_cos
            mov l, a
            mvi h, HIGH(products)
            mov a, m
            mov l, c
            dcr h
            add m                   ; top_light
            mov l, b
            mov h, c
            ora m                   ; texture
            mov l, a
            mvi h, HIGH(ramps)
            mov a, m
right_side: lxi h, 0
            dad d
            mov m, a
            ; слева u = 2 * поворот - B
left_u_1:   mvi a, 0
            sub b
            mov l, a
            sta left_u_2 + 1
            mvi h, HIGH(side_light)
            mov a, m
            mov l, c
            inr h
            ora m
            mov l, a
            mvi h, HIGH(products)
            mov a, m
            mov l, c
            dcr h
            add m
left_u_2:   mvi l, 0
            mov h, c
            ora m
            mov l, a
            mvi h, HIGH(ramps)
            mov a, m
            push psw                ; A и флаги; флаги затрёт следующая
            inx sp
            inx d
            mov a, e
cells_end:  cpi 0
            jnz next_cell

            lxi h, 0
            dad sp
            dcx h
            mvi m, 0                ; последние флаги
            lhld saved_sp
            dcx h
            dcx h                   ; адрес возврата draw_row
            sphl

            ; края силуэта
            ldax d
            inx d
            ora a
            rz
            sta edges_left
            lhld edge_left
            mov b, h
            mov c, l
            lhld edge_right
row_edge:
            ldax d
            inx d
            push d
            mov e, a
            rrc
            rrc
            rrc
            rrc
            ani 0Fh
            mov d, a
            mov a, c
            sub d
            mov c, a
            jnc edge_near
            dcr b
edge_near:
            mov a, l
            add d
            mov l, a
            jnc edge_far
            inr h
edge_far:
            mov a, e
            ani 0Fh
mask_set:   ori 0
            mov e, a
            mvi d, HIGH(masks)
            ldax d
            ana m
            mov m, a
            mov a, e
            adi 16
            mov e, a
            ldax d
            mov e, a
            ldax b
            ana e
            stax b
            pop d
            lda edges_left
            dcr a
            sta edges_left
            jnz row_edge
            ret
row_empty:
            xchg
            shld map_ptr
            ret

; HL = DE * 78, строка DE со знаком. Портит BC.
row_offset:
            mov h, d
            mov l, e
            dad h                   ; * 2
            mov b, h
            mov c, l
            dad h                   ; * 4
            dad b
            mov b, h
            mov c, l                ; * 6
            dad h
            dad h
            dad h                   ; * 48
            dad b
            dad b
            dad b
            dad b
            dad b
            ret

; ------------------------------------------------------------ укусы ---

; Укус A = 0..7 съедает восьмую часть кольца. Край неровный, от зубов.
bite:
            cpi 7
            jz eat_all
            mov d, a                ; номер
            rrc
            rrc
            rrc                     ; номер * 32
            mov e, a
            lda bite_start
            add e
            sta bite_from
            lxi h, texture
@tube:
            mov a, h
            ani 7
            mov c, a
            mvi b, 0
            push h
            lxi h, teeth
            dad b
            mov b, m                ; след зубов
            pop h
            mvi c, 32
            mov a, d
            ora a
            jnz @next_bite
            ; первый укус: край и с другой стороны
            mov a, b
            add a
            adi 32
            mov c, a
            lda bite_from
            sui 5
            sub b
            mov l, a
            call @edge
            jmp @hole
@next_bite:
            lda bite_from
            add b
            mov l, a
@hole:
            mvi m, hole
            inr l
            dcr c
            jnz @hole
            call @edge
            inr h
            mov a, h
            cpi HIGH(texture) + 32
            jnz @tube

            ; крошки из места укуса, справа от середины
            lxi h, crumbs
            mvi c, crumb_count
@crumb:
            push h
            call random
            mov a, l
            mov b, h
            pop h
            ani 31
            adi 54
            mov m, a                ; четверть строки
            inx h
            mov a, b
            ani 3
            sui 4
            mov m, a                ; скорость вниз
            inx h
            mov a, b
            rrc
            rrc
            rrc
            ani 15
            adi 48
            mov m, a                ; столбец
            inx h
            dcr c
            jnz @crumb
            mvi a, 1
            sta crumbs_on
            ret
@edge:
            mvi e, 5
@inside:
            mvi m, inside
            inr l
            dcr e
            jnz @inside
            ret
teeth:      db 0, 3, 5, 6, 6, 5, 3, 0

eat_all:
            lxi h, texture
@all:
            mvi m, hole
            inr l
            jnz @all
            inr h
            mov a, h
            cpi HIGH(texture) + 32
            jnz @all
            ret

draw_crumbs:
            lda crumbs_on
            ora a
            rz
            lxi h, crumbs
            mvi c, crumb_count
@crumb:
            push b
            mov a, m
            cpi 32 * 4
            jnc @gone
            mov e, a
            inx h
            add m                   ; место на следующий кадр
            inr m
            inx h
            mov b, m                ; столбец
            dcx h
            dcx h
            mov m, a
            push h
            push b
            mov a, e
            rrc
            rrc
            ani 3Fh
            mov e, a
            mvi d, 0
            call row_offset
            pop b
            mov c, b
            mvi b, 0
            dad b
            xchg
            lhld back
            dad d
            mov a, m
            ori 05h
            mov m, a
            pop h
@gone:
            inx h
            inx h
            inx h
            pop b
            dcr c
            jnz @crumb
            ret

; --------------------------------------------- подготовка глазури ---

dough       equ 0 * 32              ; и 1 * 32: другой узор
icing       equ 2 * 32              ; и 3 * 32
sprinkle    equ 4 * 32              ; и 5 * 32
inside      equ 6 * 32
hole        equ 7 * 32

build_glaze:
            ; tube_cos: номер косинуса * 16, косинусы для v и 31 - v равны
            lxi h, tube_cos + 40h
            lxi d, tube_cos + 5Fh
            xra a
@cosine:
            mov m, a
            stax d
            inr l
            dcr e
            adi 16
            jnz @cosine

            ; products = cos * (2 * свет - 15) * 63 / 64
            lxi d, products
@product:
            push d
            mov a, e
            rrc                     ; номер * 8
            ani 78h
            adi 68
            mvi h, HIGH(sin_tab)
            mov l, a
            mov b, m
            mov a, e
            ani 0Fh
            add a
            sui 15
            mov c, a
            call smul
            pop d
            stax d
            inr e
            jnz @product

            ; masks: каждая из четырёх четвертей даёт свою точку символа
            lxi h, masks
            lxi d, mask_dots
@mask_table:
            push d
            mov a, l
            ani 0Fh
            mov b, a
            mvi c, 0
@dot:
            mov a, b
            ora a
            jz @masked
            rar
            mov b, a
            jnc @no_dot
            ldax d
            ora c
            mov c, a
@no_dot:
            inx d
            jmp @dot
@masked:
            pop d
            mov m, c
            inr l
            mov a, l
            ani 0Fh
            jnz @mask_table
            inx d
            inx d
            inx d
            inx d
            mov a, l
            cpi 64
            jnz @mask_table

            ; тесто и глазурь с волнистыми краями, C = u
            lxi d, 0ACE1h
            mvi c, 0
@column:
            push b
            mov a, c
            mov b, c
            add a
            add a
            add b                   ; u * 5
            mvi h, HIGH(sin_tab)
            mov l, a
            mov a, m
            adi 126
            push psw
            mov a, b
            add a
            add a
            add a
            adi 40                  ; u * 8 + 40
            mov l, a
            pop psw
            add m
            rlc
            rlc
            ani 3
            inr a
            push psw                ; наружный край
            mov a, b
            add a
            add b
            adi 90                  ; u * 3 + 90
            mov l, a
            mov a, m
            adi 64
            rlc
            rlc
            ani 3
            adi 14                  ; внутренний + 1
            pop b
            sub b
            mov l, c
            mov c, a                ; ширина
            pop h
            push h                  ; L = u
            mvi h, HIGH(texture)
@tube:
            mov a, h
            sui HIGH(texture)
            sub b
            cmp c
            mvi a, dough
            jnc @paint
            mvi a, icing
@paint:
            mov m, a
            xchg                    ; случайный бит выбирает узор
            dad h
            xchg
            jnc @plain
            mov a, e
            xri 2Dh
            mov e, a
            mov a, m
            ori 32
            mov m, a
@plain:
            inr h
            mov a, h
            cpi HIGH(texture) + 32
            jnz @tube
            pop b
            inr c
            jnz @column

            ; посыпка: каждая из двух полосок
            lxi h, sprinkles
            mvi c, sprinkle_count
@sprinkle:
            push b
            mov e, m                ; u
            inx h
            mov a, m                ; v
            adi HIGH(texture)
            mov d, a
            inx h
            mov a, m                ; форма
            inx h
            push h
            mov b, a
            ani 1
            rrc
            rrc
            rrc
            adi sprinkle
            mov c, a                ; материал
            mov a, b
            add a
            add a
            push d
            mov e, a
            mvi d, 0
            lxi h, shapes
            dad d
            pop d
            call @strip
            inr d
            call @strip
            pop h
            pop b
            dcr c
            jnz @sprinkle
            ret
; Полоска HL (сдвиг, длина) от DE, только по глазури.
@strip:
            push d
            mov a, m
            inx h
            add e
            mov e, a
            mov b, m
            inx h
            inr b
@paint_strip:
            dcr b
            jz @painted
            ldax d
            ani 0C0h
            cpi icing
            jnz @not_icing
            mov a, c
            stax d
@not_icing:
            inr e
            jmp @paint_strip
@painted:
            pop d
            ret
mask_dots:  db 01h, 02h, 10h, 04h   ; справа: лево-верх, право-верх, низ
            db 02h, 01h, 04h, 10h   ; слева
            db 10h, 04h, 01h, 02h   ; справа вверх дном
            db 04h, 10h, 02h, 01h   ; слева вверх дном
; Форма: сдвиг и длина в двух соседних v
shapes:     db 0, 8, 0, 0
            db 0, 4, 0, 4
            db 0, 5, 3, 5
            db 3, 5, 0, 5

; Строит ramps по описанию HL. Для каждого материала: набор символов и
; четыре порога света, на которых прибавляется по точке.
set_ramps:
            lxi d, ramps
            mvi b, 6
            call @materials
            lxi h, ramps_common
            mvi b, 2
@materials:
            push b
            mov c, m
            inx h
            mvi b, 0
            push h
            lxi h, shades
            dad b
            mov b, h
            mov c, l
            pop h
@light:
            mov a, e
            ani 31
            cmp m
            jc @same
            inx h
            inx b
            jmp @light
@same:
            ldax b
            stax d
            inr e
            mov a, e
            ani 31
            jnz @light
@seek:
            mov a, m
            inx h
            inr a
            jnz @seek
            pop b
            dcr b
            jnz @materials
            ret
shades:     db 00h, 01h, 05h, 07h, 17h
            db 00h, 04h, 12h, 16h, 17h
even        equ 0
odd         equ 5
never       equ 99
; Тесто (два узора), глазурь (два), посыпка (два)
ramps_vanilla:
            db even, 0, 15, 29, never, 255
            db odd, 0, 19, 31, never, 255
            db even, 0, 4, 11, 18, 255
            db odd, 0, 7, 14, 21, 255
            db even, never, never, never, never, 255
            db even, 22, never, never, never, 255
ramps_choco:
            db even, 0, 7, 14, never, 255
            db odd, 0, 10, 18, never, 255
            db even, 6, 31, never, never, 255
            db even, 10, 31, never, never, 255
            db even, 0, 0, 0, 0, 255
            db even, 0, 0, 0, 8, 255
ramps_sugar:
            db even, 0, 13, 26, never, 255
            db odd, 0, 17, 29, never, 255
            db even, 0, 12, 25, never, 255
            db odd, 0, 4, 10, 17, 255
            db even, 0, 0, 0, 6, 255
            db even, 0, 0, 0, 6, 255
; Мякиш на месте укуса и дырка
ramps_common:
            db odd, 0, 0, 0, 10, 255
            db even, never, never, never, never, 255

; ------------------------------------------------------------ данные ---

; Четверть синуса, * 63
quarter_sin:
            db 0, 2, 3, 5, 6, 8, 9, 11, 12, 14, 15, 17, 18, 20, 21, 23
            db 24, 26, 27, 28, 30, 31, 32, 34, 35, 36, 38, 39, 40, 41, 42, 43
            db 45, 46, 47, 48, 49, 50, 51, 52, 52, 53, 54, 55, 56, 56, 57, 58
            db 58, 59, 59, 60, 60, 61, 61, 61, 62, 62, 62, 63, 63, 63, 63, 63
            db 63

; Строки. Русские буквы в КОИ-7 стоят на месте строчных латинских.
; 3D-ПОНЧИК. АВТОР: А. ДЕМИН, 2026
; РК-86: МУКА, САХАР, ТАБЛИЦА СИНУСОВ... СТАВИМ В ПЕЧЬ.
text_boot:  db 1Fh, 0Dh, 0Ah, "3D-pon~ik. awtor: a. demin, 2026", 0Dh, 0Ah, 0Dh, 0Ah
            db "rk-86: muka, sahar, tablica sinusow... stawim w pe~x.", 0
; ПОНЧИК ИЗ БУКВ. ПРИВЕТ, DONUT.C!
text_letters: db 23, "pon~ik iz bukw. priwet, DONUT.C!", 0
; ПОНЧИК В ГЛАЗУРИ, С ПОСЫПКОЙ
text_vanilla: db 25, "pon~ik w glazuri, s posypkoj", 0
; ШОКОЛАДНЫЙ
text_choco: db 34, "{okoladnyj", 0
; В САХАРНОЙ ПУДРЕ
text_sugar: db 31, "w saharnoj pudre", 0
; А ТЕПЕРЬ САМОЕ ВКУСНОЕ
text_bite:  db 28, "a teperx samoe wkusnoe", 0
; ПРИЯТНОГО АППЕТИТА!
text_end:   db 29, "priqtnogo appetita!", 0
; ПРОБЕЛ: СЛЕДУЮЩИЙ ПОНЧИК. ДРУГАЯ КЛАВИША: ВЫХОД
text_keys:  db 15, "probel: sledu`}ij pon~ik. drugaq klawi{a: wyhod", 0
; АВТОР: А. ДЕМИН, 2026
text_author: db 28, "awtor: a. demin, 2026", 0

started:    db 0
seed:       dw 0ACE1h

; Таблицы ниже строит tools/build_donut.ts
; <donut-data>
; Кольца пончика из букв
rings:      db 7,63,32,2,19,60,31,7,31,55,31,11,42,47,29,14,51,37,28,17
            db 58,26,26,19,62,13,24,21,63,0,21,21,62,243,19,21,58,230,17,19
            db 51,219,15,17,42,209,13,14,31,201,12,11,19,196,11,7,7,193,11,2
            db 249,193,11,254,237,196,11,249,225,201,12,245,214,209,13,242,205,219,15,239
            db 198,230,17,237,194,243,19,235,193,0,21,235,194,13,24,235,198,26,26,237
            db 205,37,28,239,214,47,29,242,225,55,31,245,237,60,31,249,249,63,32,254
ring_count  equ 30

; Посыпка: u, v, форма
sprinkles:  db 0,6,3,113,11,3,107,6,3,171,7,3,153,8,2,169,12,2,231,3
            db 2,4,10,1,198,6,1,20,6,0,104,3,0,127,4,3,82,3,1,136
            db 12,0,215,4,0,53,11,1,227,11,2,78,7,0,93,5,2,36,6,1
            db 244,7,0,185,5,0,56,4,0,90,9,2,211,9,1,152,4,1,174,3
            db 3,29,11,0,117,3,1,122,7,2,72,4,3,40,3,3,135,8,2,192
            db 11,1,13,3,2,67,9,3,77,12,2,141,3,2,49,8,1,241,3,2
            db 228,6,3,162,3,1,188,8,1,28,3,1,3,3,0,205,3,3,194,3
            db 0
sprinkle_count equ 47

; Углы наклонов: полный оборот за 60 шагов
tilt_angles:db 0,4,9,13,17,21,26,30,34,38,43,47,51,55,60,64,68,73,77,81
            db 85,90,94,98,102,107,111,115,119,124,128,132,137,141,145,149,154,158,162,166
            db 171,175,179,183,188,192,196,201,205,209,213,218,222,226,230,235,239,243,247,252

; Карты пончика, наклон от 0 до 90 градусов через 6
map_list:   dw map_0, map_1, map_2, map_3, map_4, map_5, map_6, map_7, map_8, map_9, map_10, map_11, map_12, map_13, map_14, map_15
map_0:      db 0,15,6,127,1,11,11,8,87,8,6,13,28,28,28,28,20,0,14,9
            db 127,3,11,11,11,8,11,11,8,11,2,125,28,0,17,12,127,4,11,18
            db 11,11,8,11,11,8,11,8,23,2,172,20,0,17,13,127,5,18,11,11
            db 18,11,8,11,11,8,11,8,23,1,205,0,19,15,127,6,18,18,11,18
            db 11,8,18,11,8,20,8,8,20,8,1,228,0,20,16,127,7,18,18,18
            db 18,8,18,11,8,11,11,8,11,23,8,61,1,253,0,22,17,126,8,18
            db 18,18,18,27,11,18,8,11,8,11,8,20,8,23,23,2,255,29,0,23
            db 18,126,9,18,40,18,27,18,18,27,11,11,8,11,8,11,23,23,23,8
            db 2,255,45,0,24,19,126,10,40,40,40,27,18,18,27,18,8,11,8,11
            db 23,20,8,23,23,50,2,255,53,0,25,20,126,11,10,40,30,40,18,27
            db 18,27,11,8,11,23,11,23,23,20,23,23,61,2,255,68,0,25,20,125
            db 12,10,10,10,52,40,52,11,27,11,8,8,20,8,20,23,23,23,23,26
            db 2,255,77,0,25,20,125,15,36,17,13,52,40,52,27,11,8,8,20,8
            db 20,23,23,20,23,26,23,2,3,19,3,24,18,102,14,10,52,52,8,27
            db 20,8,23,20,23,23,20,23,26,23,26,50,3,2,255,37,4,23,17,91
            db 15,30,41,8,11,23,23,11,26,23,20,26,23,26,20,50,26,3,2,255
            db 29,5,20,16,80,14,52,23,8,23,26,20,23,26,44,23,26,44,23,26
            db 50,1,2,6,18,15,68,14,50,23,26,44,23,26,26,44,26,26,44,23
            db 26,50,0,6,18,15,60,14,50,29,26,44,29,26,26,44,26,26,44,29
            db 26,50,0,5,20,16,48,14,28,29,3,29,26,24,29,26,44,29,26,44
            db 29,26,50,1,8,4,23,17,37,15,38,31,3,9,29,29,9,26,29,24
            db 26,29,26,24,50,26,3,8,255,23,3,24,18,26,14,35,28,28,3,22
            db 24,3,29,24,29,29,24,29,26,29,26,29,3,8,255,37,0,25,20,3
            db 15,67,12,16,28,51,28,22,9,3,3,24,3,24,29,29,24,29,26,29
            db 2,12,28,0,25,20,3,12,35,35,35,28,51,28,9,22,9,3,3,24
            db 3,24,29,29,29,29,26,2,255,71,0,25,20,2,11,35,51,38,51,4
            db 22,4,22,9,3,9,29,9,29,29,24,29,29,32,2,255,65,0,24,19
            db 2,10,51,51,51,22,4,4,22,4,3,9,3,9,29,24,3,29,29,29
            db 2,255,53,0,23,18,2,9,4,51,4,22,4,4,22,9,9,3,9,3
            db 9,29,29,29,3,2,255,39,0,22,17,2,8,4,4,4,4,22,9,4
            db 3,9,3,9,3,24,3,29,29,2,255,23,0,20,16,1,7,4,4,4
            db 4,3,4,9,3,9,9,3,9,29,3,32,1,247,0,19,15,1,6,4
            db 4,9,4,9,3,4,9,3,24,3,3,24,3,1,225,0,17,13,1,5
            db 4,9,9,4,9,3,9,9,3,9,3,29,1,199,0,17,12,1,4,9
            db 4,9,9,3,9,9,3,9,3,29,2,163,17,0,14,9,1,3,9,9
            db 9,3,9,9,3,9,2,119,19,0,15,6,1,1,9,9,3,21,3,6
            db 7,19,19,19,19,17
map_1:      db 0,13,5,127,1,11,11,34,23,5,12,28,28,28,28,0,14,9,127,3
            db 11,11,11,11,8,11,8,11,2,124,28,0,17,12,127,5,11,18,8,11
            db 11,11,8,11,8,8,23,2,172,20,0,17,13,127,6,18,11,27,11,11
            db 18,8,11,11,23,8,23,1,204,0,19,15,127,7,18,18,27,11,18,11
            db 8,11,11,8,11,23,8,23,1,228,0,20,16,126,8,18,27,11,18,18
            db 18,8,11,8,11,8,20,8,23,23,1,253,0,22,17,126,9,27,18,40
            db 18,18,8,18,11,8,11,8,11,23,8,23,23,2,255,29,0,23,18,126
            db 9,40,18,40,18,18,27,18,27,11,11,8,23,11,23,23,23,23,2,255
            db 45,0,24,19,126,10,40,10,40,18,52,18,18,8,18,8,20,8,23,11
            db 23,23,26,50,2,255,53,0,25,20,126,12,30,10,10,40,27,40,27,11
            db 27,11,23,11,23,23,20,23,23,23,50,2,255,68,0,25,20,125,13,17
            db 30,10,10,52,27,18,27,11,8,11,23,23,11,26,23,20,50,23,2,255
            db 77,0,25,20,125,15,25,36,30,17,52,52,18,8,8,11,8,23,20,23
            db 23,44,23,26,26,2,3,27,3,24,18,105,16,84,30,52,27,8,11,23
            db 8,20,23,26,20,26,23,26,26,29,3,3,255,37,4,23,17,91,15,13
            db 52,8,8,8,23,20,23,26,20,26,23,26,44,26,50,3,2,255,29,5
            db 20,16,79,14,30,8,23,23,20,23,26,26,20,26,26,44,26,26,50,1
            db 2,6,18,15,66,14,61,23,26,44,26,26,26,44,26,26,44,26,26,32
            db 0,6,18,15,58,13,26,26,26,24,26,26,29,44,26,29,44,26,29,50
            db 0,5,20,16,47,14,22,29,29,29,29,44,29,29,44,29,26,29,44,29
            db 32,1,8,4,23,17,36,15,66,3,3,3,9,29,29,24,29,29,44,29
            db 29,29,26,29,3,8,255,23,3,24,18,23,15,88,22,22,4,3,3,24
            db 3,29,24,29,29,24,29,29,29,29,3,12,255,37,0,25,20,3,14,57
            db 38,38,51,28,4,22,22,9,3,24,3,29,24,29,29,24,29,32,2,12
            db 30,0,25,20,3,12,35,28,35,51,22,51,3,4,3,9,3,24,3,29
            db 24,3,29,29,32,2,255,71,0,25,20,2,10,51,35,51,4,22,51,3
            db 4,9,3,9,3,29,9,29,29,29,3,29,2,255,65,0,24,19,2,9
            db 51,4,51,4,22,4,4,3,9,3,9,3,9,29,9,29,29,3,2,255
            db 53,0,23,18,2,8,4,4,4,4,4,22,9,4,3,9,3,9,29,9
            db 29,3,32,2,255,39,0,22,17,2,7,4,9,4,4,4,3,4,9,3
            db 9,9,3,29,9,29,14,2,255,23,0,20,16,1,7,4,22,9,4,9
            db 4,3,9,9,3,9,3,3,24,14,1,247,0,19,15,1,6,4,9,22
            db 9,9,4,3,9,9,3,9,29,3,3,1,225,0,17,13,1,5,9,4
            db 3,9,9,4,3,9,9,29,3,3,1,195,0,17,12,1,4,9,3,4
            db 9,9,9,3,9,29,3,3,2,163,17,0,14,9,1,2,9,9,9,9
            db 3,9,3,9,2,115,19,0,13,5,1,0,9,9,21,3,5,3,19,19
            db 19,19
map_2:      db 0,11,4,127,1,34,11,8,4,12,28,28,28,0,15,9,127,4,11,8
            db 18,11,11,23,8,11,3,109,28,20,0,15,11,127,5,18,11,11,11,27
            db 11,8,11,23,11,1,172,0,17,13,127,6,18,18,11,11,27,11,11,8
            db 11,8,23,11,1,204,0,20,15,127,7,18,18,18,18,8,18,11,8,11
            db 8,20,8,23,23,2,221,20,0,20,16,126,8,18,18,18,18,27,11,18
            db 8,11,8,11,23,23,8,20,1,252,0,22,17,126,9,18,40,18,27,18
            db 18,27,11,11,8,11,8,23,20,23,61,2,255,29,0,23,18,126,10,40
            db 40,52,18,18,18,27,18,8,11,8,20,8,23,20,23,50,2,255,45,0
            db 24,19,126,11,10,40,52,40,40,27,18,27,11,8,11,23,11,23,23,26
            db 23,23,2,255,52,0,22,19,125,12,10,10,52,10,40,27,18,27,11,8
            db 8,11,23,20,23,26,23,26,0,0,25,20,125,13,17,17,30,10,52,40
            db 27,18,8,8,11,23,20,23,23,44,23,26,50,2,255,77,0,24,20,125
            db 15,25,36,17,13,52,52,40,8,11,8,8,20,23,23,44,23,26,26,26
            db 1,11,3,24,18,103,16,86,30,52,52,11,8,8,20,23,23,44,23,26
            db 26,26,26,29,3,3,255,37,4,23,17,91,15,36,52,52,8,23,8,44
            db 23,23,44,26,26,44,26,26,32,3,2,255,29,5,20,16,78,15,68,27
            db 8,23,20,26,26,23,44,26,26,24,26,26,32,1,10,6,18,15,65,14
            db 41,26,23,44,26,26,26,44,29,26,44,29,26,32,0,6,18,15,56,13
            db 23,26,26,29,44,29,26,24,26,29,44,29,29,32,0,5,20,16,51,15
            db 69,29,29,29,29,29,44,29,24,29,29,26,24,29,32,1,10,4,23,17
            db 34,14,28,29,3,3,3,24,29,24,3,29,24,26,29,29,29,3,3,8
            db 255,23,3,24,18,24,14,22,28,22,3,9,3,3,24,3,24,29,29,9
            db 29,29,29,3,3,12,255,37,0,24,20,3,13,12,38,51,28,51,22,22
            db 9,3,9,3,24,3,29,9,29,29,29,3,1,14,0,25,20,2,11,35
            db 51,28,51,4,22,4,22,9,3,9,29,9,3,29,24,3,29,14,2,255
            db 71,0,22,19,2,10,51,28,4,51,4,22,9,4,3,9,3,9,29,3
            db 9,29,29,3,0,0,24,19,2,9,4,28,4,4,4,9,22,9,22,9
            db 3,24,3,9,29,3,3,29,2,255,49,0,23,18,2,8,4,4,22,9
            db 4,4,3,9,4,3,9,29,9,3,29,3,3,2,255,39,0,22,17,1
            db 7,4,4,4,3,4,9,4,3,9,3,9,3,24,3,3,3,2,255,23
            db 0,20,16,1,6,4,9,4,3,4,9,9,3,9,9,3,9,3,3,29
            db 1,243,0,20,15,1,5,4,9,9,4,3,9,9,3,9,9,3,3,3
            db 24,2,215,17,0,17,13,1,4,9,4,9,9,3,9,9,3,9,3,9
            db 3,1,195,0,15,11,1,3,9,9,9,3,9,9,3,9,3,9,1,163
            db 0,15,9,1,2,3,9,9,9,9,3,3,24,3,103,19,17,0,11,4
            db 1,31,21,9,3,4,3,19,19,19
map_3:      db 0,5,1,128,1,1,4,0,14,8,127,4,11,11,27,11,23,8,34,3
            db 93,28,20,0,16,11,127,5,18,11,11,18,8,11,11,8,23,11,2,156
            db 20,0,18,13,127,6,18,18,11,18,11,8,11,8,11,8,23,11,2,189
            db 20,0,18,14,127,7,18,18,18,18,18,8,11,11,8,11,8,23,23,1
            db 221,0,20,16,126,8,18,18,18,18,18,27,11,27,11,11,23,8,20,23
            db 23,1,244,0,22,17,126,9,40,18,40,18,27,18,18,8,11,8,11,23
            db 11,23,26,23,2,255,20,0,23,18,126,10,40,40,40,52,18,18,27,18
            db 11,8,11,23,8,20,26,23,23,2,255,36,0,24,19,126,11,10,10,40
            db 52,40,18,27,18,8,11,8,11,23,23,23,44,50,23,2,255,52,0,22
            db 19,125,12,10,10,10,30,40,27,40,8,18,8,11,23,23,20,23,26,23
            db 29,0,0,25,20,125,13,17,17,17,30,40,52,52,11,27,11,23,8,20
            db 23,26,20,26,26,32,2,255,69,0,23,20,125,15,25,36,17,13,30,10
            db 27,27,11,8,8,20,23,26,20,26,26,26,29,0,2,26,19,113,16,33
            db 63,13,30,40,8,8,8,20,23,23,44,26,26,26,44,50,3,4,3,27
            db 255,37,4,23,17,91,15,36,13,52,8,8,20,23,26,23,44,26,26,44
            db 29,26,14,3,2,255,29,5,20,16,78,15,49,52,8,23,20,26,26,26
            db 44,26,29,44,29,26,14,1,10,6,18,15,63,14,41,23,23,44,26,26
            db 29,44,29,26,24,29,26,14,0,6,18,15,53,13,23,26,26,29,44,29
            db 29,44,29,29,29,24,29,32,0,5,20,16,48,14,69,26,29,9,29,29
            db 24,29,29,24,29,29,29,29,29,1,10,4,23,17,31,13,22,3,9,3
            db 3,29,9,29,24,29,3,24,29,29,29,14,3,8,255,23,2,26,19,14
            db 13,57,28,22,22,9,3,9,3,3,24,3,24,3,29,24,3,29,14,4
            db 12,30,255,37,0,23,20,3,12,35,28,51,28,4,22,4,22,9,3,9
            db 29,9,29,9,29,3,29,3,0,0,25,20,2,10,51,51,51,22,4,4
            db 22,9,22,9,3,24,3,9,29,3,9,29,31,2,255,69,0,22,19,2
            db 9,4,51,4,22,4,4,3,4,9,3,9,3,9,3,29,9,3,29,0
            db 0,24,19,2,8,4,4,4,22,9,4,9,22,9,3,9,3,9,3,24
            db 3,3,3,2,255,49,0,23,18,1,7,4,4,4,3,4,9,4,3,9
            db 9,3,9,3,9,3,29,3,2,255,33,0,22,17,1,6,4,9,4,9
            db 22,9,9,4,3,9,3,9,29,9,3,3,2,255,17,0,20,16,1,5
            db 4,9,9,4,9,3,9,9,3,9,3,9,3,3,9,1,241,0,18,14
            db 1,4,9,4,9,9,9,3,9,9,3,9,3,9,14,1,215,0,18,13
            db 1,3,9,9,9,9,4,3,9,9,3,9,3,29,2,183,17,0,16,11
            db 1,2,9,9,9,9,3,9,9,3,3,9,2,147,17,0,14,8,1,1
            db 3,9,9,9,3,3,21,3,87,19,17,0,5,1,0,30,1,1
map_4:      db 255,0,13,6,127,3,11,11,11,8,34,4,45,28,28,28,0,15,10,127
            db 5,18,11,11,18,8,11,8,23,11,2,140,20,0,16,12,127,6,18,18
            db 11,18,11,8,18,20,8,8,20,1,188,0,18,14,126,8,27,11,18,18
            db 18,8,18,11,8,20,8,23,20,1,212,0,19,15,126,8,18,18,40,18
            db 18,8,18,11,8,11,8,23,20,50,1,237,0,22,17,126,9,40,18,40
            db 18,40,8,18,27,11,11,8,23,20,23,26,23,2,255,20,0,23,18,126
            db 10,40,40,40,40,52,18,18,27,11,8,11,23,23,20,23,26,23,2,255
            db 36,0,24,19,126,11,10,10,40,10,27,40,27,18,8,11,8,11,23,23
            db 44,23,26,50,2,255,52,0,24,19,125,12,10,10,10,30,40,52,40,27
            db 11,8,11,23,20,23,23,26,26,26,2,255,61,0,25,20,125,13,17,17
            db 17,30,10,52,40,27,27,11,23,20,23,23,44,23,26,29,14,2,255,69
            db 0,23,20,125,15,25,36,17,36,10,30,52,18,8,8,11,23,26,20,26
            db 26,26,26,29,0,0,29,21,126,17,13,56,63,63,36,30,40,27,27,23
            db 20,23,23,44,26,26,44,29,32,3,5,3,19,27,255,53,4,23,17,94
            db 16,70,36,30,27,8,20,26,23,26,44,26,26,24,29,29,32,3,11,255
            db 29,5,20,16,81,16,47,68,8,8,44,23,26,29,44,26,29,24,26,29
            db 14,1,11,6,18,15,61,14,69,8,26,26,44,29,26,24,29,26,24,29
            db 29,14,0,6,18,15,50,13,8,26,29,26,29,24,29,29,24,29,29,24
            db 3,32,0,5,20,16,42,14,19,29,29,29,9,29,29,24,29,3,24,29
            db 29,3,3,1,14,4,23,17,29,13,29,3,22,3,24,3,9,29,3,24
            db 3,29,24,3,29,31,3,14,255,23,0,29,21,1,12,12,57,28,4,28
            db 9,22,9,3,9,3,3,9,29,9,29,3,29,3,22,5,12,28,30,255
            db 53,0,23,20,2,10,51,35,4,28,4,4,3,4,3,9,3,9,3,24
            db 3,9,29,3,3,0,0,25,20,2,9,4,51,4,22,4,4,22,9,9
            db 22,9,3,24,3,9,3,29,3,66,2,255,69,0,24,19,2,8,4,4
            db 4,22,4,9,4,3,9,3,9,9,3,9,3,3,3,3,2,255,55,0
            db 24,19,1,7,4,4,4,9,22,4,9,3,9,9,22,24,3,9,3,3
            db 3,22,2,255,49,0,23,18,1,6,4,9,4,9,22,9,4,9,3,9
            db 9,3,9,3,3,3,3,2,255,33,0,22,17,1,5,4,9,9,4,9
            db 3,9,4,9,3,9,3,9,3,3,3,2,255,17,0,19,15,1,4,9
            db 4,9,9,9,3,9,4,9,3,9,3,3,3,1,231,0,18,14,1,3
            db 9,9,9,4,9,3,9,9,9,3,3,9,3,1,209,0,16,12,1,2
            db 9,9,9,9,9,3,9,9,3,3,9,1,179,0,15,10,1,1,9,9
            db 9,9,3,9,3,3,15,2,131,17,0,13,6,1,31,9,9,9,3,21
            db 4,39,19,19,19,255
map_5:      db 255,0,9,3,127,3,11,11,3,12,28,28,0,13,8,127,5,18,11,11
            db 8,11,8,34,2,108,28,0,15,11,127,6,18,18,11,18,11,8,11,8
            db 11,23,1,172,0,17,13,126,8,18,27,11,18,18,11,27,11,8,20,23
            db 61,1,204,0,19,15,126,9,18,27,40,18,18,8,18,11,8,11,8,23
            db 23,20,1,236,0,20,16,126,9,40,18,40,40,18,27,18,11,8,11,8
            db 23,20,23,50,1,253,0,22,17,126,10,40,10,40,40,18,52,18,8,18
            db 8,20,8,20,23,26,26,2,255,29,0,23,18,126,11,10,10,10,40,52
            db 40,27,18,11,8,8,11,23,44,23,26,32,2,255,45,0,24,19,125,12
            db 10,10,17,30,40,40,52,18,8,18,23,8,20,26,23,26,26,3,2,255
            db 61,0,25,20,125,13,17,17,17,30,17,52,40,27,18,8,8,20,23,26
            db 20,26,29,26,66,2,255,69,0,23,20,125,15,36,25,17,36,17,30,52
            db 40,8,8,11,23,26,20,26,26,29,29,29,0,0,26,21,125,16,25,62
            db 36,63,36,17,30,27,27,11,23,26,23,44,26,29,44,29,29,66,2,255
            db 85,3,24,18,106,17,59,84,63,13,27,8,20,23,26,26,44,26,29,44
            db 29,3,14,3,3,255,37,5,20,16,81,16,73,83,27,23,23,44,29,26
            db 44,29,29,24,29,29,31,1,11,6,18,15,59,14,83,23,23,29,44,29
            db 29,44,29,29,3,24,29,14,0,6,18,15,46,13,19,26,29,24,29,29
            db 24,3,24,29,29,3,29,22,0,5,20,16,35,13,50,29,9,3,29,9
            db 29,3,24,29,9,29,3,3,3,1,14,3,24,18,18,12,38,4,22,3
            db 9,3,9,3,9,29,3,24,3,3,24,3,66,3,12,255,37,0,26,21
            db 2,11,35,51,28,4,22,4,22,9,22,9,3,24,3,9,3,24,3,3
            db 3,22,2,255,85,0,23,20,2,9,51,4,4,28,4,9,22,9,4,3
            db 9,3,9,3,24,3,3,9,31,0,0,25,20,2,8,4,4,4,22,4
            db 9,4,3,9,9,22,9,3,24,3,3,9,22,3,2,255,69,0,24,19
            db 1,7,4,4,4,9,22,4,9,3,9,4,3,9,9,3,3,9,3,31
            db 2,255,55,0,23,18,1,6,4,9,4,9,22,9,4,9,3,9,9,3
            db 9,3,9,3,22,2,255,39,0,22,17,1,5,4,9,9,4,9,3,9
            db 4,9,3,9,3,9,3,9,31,2,255,23,0,20,16,1,4,9,4,9
            db 9,9,3,9,4,9,3,9,3,9,3,22,1,247,0,19,15,1,3,9
            db 9,9,4,9,9,3,9,9,3,9,3,3,9,1,227,0,17,13,1,2
            db 9,9,9,9,9,9,3,9,9,3,22,3,1,195,0,15,11,1,1,9
            db 9,9,9,9,3,9,3,9,9,1,163,0,13,8,1,0,9,9,3,9
            db 9,3,21,2,99,19,0,9,3,0,30,9,9,3,3,19,19,255
map_6:      db 255,255,0,13,6,127,4,11,18,11,11,11,4,44,28,28,28,0,15,10
            db 127,6,18,18,11,18,8,11,8,20,11,2,140,28,0,16,12,126,7,18
            db 11,18,18,18,8,11,11,8,23,23,1,188,0,18,14,126,9,27,18,40
            db 18,18,8,18,11,8,11,23,23,26,1,220,0,20,16,126,9,40,18,40
            db 40,18,27,18,11,27,20,8,23,20,26,23,1,244,0,22,17,126,10,40
            db 10,40,40,18,52,18,27,11,8,11,23,20,23,26,32,2,255,29,0,23
            db 18,126,11,10,10,10,40,52,40,18,27,18,8,11,23,23,20,26,26,32
            db 2,255,45,0,24,19,125,12,10,10,17,30,40,10,27,40,8,18,23,8
            db 20,26,23,24,26,31,2,255,61,0,25,20,125,13,17,17,17,13,10,30
            db 40,27,18,27,23,20,23,23,44,26,29,29,29,2,255,68,0,25,20,125
            db 14,25,25,17,36,17,30,30,40,27,8,11,23,26,44,26,26,29,29,3
            db 2,255,77,0,26,21,125,16,25,36,62,63,36,25,30,52,27,11,23,23
            db 26,44,26,29,24,29,3,32,2,255,84,0,29,21,126,17,85,36,42,33
            db 42,42,36,52,8,20,23,26,26,44,29,29,24,29,3,31,5,3,19,27
            db 255,53,4,21,17,100,18,76,58,86,27,23,23,44,29,26,24,29,29,24
            db 3,29,31,1,3,5,20,16,77,16,46,13,8,26,29,29,24,29,29,24
            db 29,3,24,3,31,1,2,5,20,16,40,13,26,23,29,29,29,9,29,24
            db 3,29,9,3,29,3,22,1,8,4,21,17,25,12,22,3,9,3,3,9
            db 29,9,3,9,29,3,9,3,3,22,1,12,0,29,21,1,11,90,28,28
            db 4,22,4,3,4,9,3,9,3,9,3,29,9,3,3,22,22,5,12,28
            db 30,255,53,0,26,21,2,9,51,4,51,4,22,9,4,3,4,3,9,3
            db 9,3,9,3,9,3,22,22,2,255,81,0,25,20,2,8,4,4,4,22
            db 9,4,4,3,9,4,3,9,3,9,3,9,3,3,28,2,255,71,0,25
            db 20,1,7,4,4,4,3,4,9,4,3,9,4,3,9,9,3,9,3,3
            db 22,22,2,255,65,0,24,19,1,6,4,9,4,3,4,9,9,4,3,9
            db 9,3,9,3,9,22,3,66,2,255,55,0,23,18,1,5,4,9,9,4
            db 3,9,9,9,4,3,9,3,9,3,9,22,22,2,255,39,0,22,17,1
            db 4,9,4,9,9,9,3,9,4,9,3,9,9,3,3,4,66,2,255,23
            db 0,20,16,1,3,9,9,9,9,4,3,9,9,9,3,9,3,9,22,9
            db 1,241,0,18,14,1,2,9,9,9,9,9,3,9,9,9,3,4,3,22
            db 1,211,0,16,12,1,1,9,9,9,9,9,3,9,9,3,9,22,1,179
            db 0,15,10,1,0,9,9,9,3,9,9,3,9,9,2,131,19,0,13,6
            db 1,30,9,9,3,21,22,4,35,19,19,19,255,255
map_7:      db 255,255,255,0,14,8,127,6,18,8,18,11,8,23,48,3,92,28,20,0
            db 16,11,127,7,18,18,18,18,8,18,11,23,8,11,2,157,28,0,17,13
            db 126,8,18,18,18,40,11,27,18,11,8,23,20,61,1,204,0,19,15,126
            db 9,40,18,40,18,40,27,18,11,8,11,8,23,26,29,1,236,0,22,17
            db 126,10,40,10,40,40,18,52,18,27,11,8,11,23,20,23,29,26,2,255
            db 20,0,23,18,126,11,10,10,10,40,52,40,40,27,11,27,20,8,23,44
            db 26,26,26,2,255,36,0,24,19,125,12,10,10,17,30,40,10,52,18,27
            db 18,23,11,23,26,26,44,32,24,2,255,52,0,25,20,125,13,17,17,17
            db 13,10,30,10,27,40,8,11,23,23,44,26,26,29,3,3,2,255,68,0
            db 25,20,125,14,25,17,25,36,17,13,10,52,52,8,11,23,26,44,26,29
            db 29,24,31,2,255,77,0,26,21,125,15,25,25,62,36,63,25,36,52,52
            db 11,23,26,26,44,26,29,24,3,3,14,2,255,84,0,26,21,125,17,25
            db 36,62,42,33,33,63,30,8,8,44,26,26,24,29,29,24,3,3,66,2
            db 255,85,2,24,19,115,19,63,71,54,55,70,52,8,26,29,44,29,29,24
            db 3,29,9,3,66,2,3,19,5,20,16,91,18,7,49,23,29,24,29,29
            db 9,29,29,9,3,3,9,31,1,3,5,20,16,31,12,29,29,3,3,24
            db 3,9,3,24,3,3,9,3,3,22,1,12,2,24,19,11,11,12,22,4
            db 3,4,3,9,3,9,3,9,3,9,3,3,9,22,31,2,12,28,0,26
            db 21,2,9,51,4,51,4,22,9,22,9,4,3,9,3,9,3,9,3,9
            db 22,22,28,2,255,85,0,26,21,2,8,4,4,4,22,9,4,9,22,9
            db 9,22,9,3,9,3,9,3,22,22,28,2,255,81,0,25,20,1,7,4
            db 4,22,9,4,9,4,3,9,9,22,9,9,3,9,3,22,4,66,2,255
            db 71,0,25,20,1,6,4,9,22,9,4,9,9,9,22,9,9,3,9,3
            db 4,3,4,22,66,2,255,65,0,24,19,1,5,4,9,9,3,4,9,9
            db 9,3,4,9,3,9,9,22,3,22,4,2,255,49,0,23,18,1,4,9
            db 9,4,9,3,9,9,9,4,3,9,9,3,9,22,22,4,2,255,33,0
            db 22,17,1,3,9,9,9,9,3,4,9,9,9,3,9,9,22,3,4,22
            db 2,255,17,0,19,15,1,2,9,9,9,9,9,3,9,9,9,3,4,3
            db 4,31,1,227,0,17,13,1,1,9,9,9,9,3,9,9,9,3,9,22
            db 22,1,195,0,16,11,1,0,9,9,9,3,9,9,9,3,4,24,2,151
            db 19,0,14,8,1,30,9,9,9,9,3,22,21,3,83,19,17,255,255,255
map_8:      db 255,255,255,0,11,4,127,5,11,11,8,4,12,28,28,20,0,14,9,127
            db 7,18,18,8,18,11,8,11,11,2,124,28,0,17,12,126,8,18,18,18
            db 18,27,11,18,8,20,8,11,2,173,28,0,18,14,126,9,40,18,40,18
            db 27,18,18,27,11,23,11,23,29,1,220,0,20,16,126,10,40,40,40,40
            db 52,18,40,8,18,8,11,23,20,29,23,1,252,0,22,17,126,11,10,10
            db 40,10,52,40,18,52,18,8,11,23,23,44,26,14,2,255,29,0,23,18
            db 125,12,10,10,10,30,10,10,52,40,27,11,8,11,26,23,44,29,14,2
            db 255,45,0,24,19,125,13,17,17,17,30,17,30,10,52,40,8,11,23,23
            db 44,26,29,29,3,2,255,61,0,25,20,125,14,25,17,36,17,25,13,17
            db 30,27,18,8,23,26,44,26,29,9,3,66,2,255,77,0,26,21,125,15
            db 25,25,36,62,63,62,36,30,52,18,23,26,26,44,29,29,9,3,3,66
            db 2,255,84,0,26,21,125,16,25,25,63,56,33,82,42,13,27,8,44,26
            db 29,24,29,3,24,3,22,43,2,255,85,0,24,21,125,18,17,36,62,33
            db 59,79,54,69,20,29,26,3,24,29,9,3,29,4,3,66,0,3,23,18
            db 107,19,10,80,2,41,26,9,29,3,9,29,9,3,9,3,3,22,22,2
            db 2,19,3,23,18,18,11,35,29,3,9,3,9,3,9,3,9,3,9,22
            db 3,9,22,28,2,8,28,0,24,21,2,9,51,4,51,4,22,9,22,9
            db 4,3,9,3,9,9,22,9,3,22,22,28,0,0,26,21,2,8,4,22
            db 9,4,4,4,3,4,9,3,9,4,3,9,3,4,3,4,22,43,2,255
            db 85,0,26,21,1,6,4,4,9,4,9,4,3,4,9,9,3,4,9,3
            db 9,22,9,22,28,38,2,255,81,0,25,20,1,5,4,9,4,9,9,4
            db 9,3,9,4,9,3,9,3,4,3,4,22,38,2,255,71,0,24,19,1
            db 4,9,4,9,9,9,4,9,3,9,9,4,3,9,9,22,9,22,28,2
            db 255,55,0,23,18,1,3,9,9,4,9,9,9,9,9,3,9,4,9,3
            db 9,22,4,28,2,255,39,0,22,17,1,3,9,9,3,9,9,9,4,9
            db 3,9,9,9,22,9,22,28,2,255,23,0,20,16,1,2,9,9,9,3
            db 9,9,9,9,9,3,4,3,4,3,4,1,243,0,18,14,1,1,9,9
            db 9,3,9,9,9,9,3,9,4,3,28,1,211,0,17,12,1,0,9,3
            db 9,9,9,9,9,3,4,3,9,2,167,19,0,14,9,1,30,9,9,9
            db 9,3,9,22,21,2,115,19,0,11,4,1,28,9,9,9,4,3,19,19
            db 17,255,255,255
map_9:      db 255,255,255,255,0,13,5,127,5,18,8,74,8,5,12,28,28,28,28,0
            db 15,10,126,7,18,11,18,18,18,8,11,23,18,2,140,28,0,18,13,126
            db 9,18,40,18,27,18,18,27,11,11,8,23,11,2,189,28,0,19,15,126
            db 10,40,40,40,52,18,40,18,27,11,8,11,23,26,14,1,236,0,22,17
            db 126,11,10,40,10,52,40,40,40,27,18,27,11,23,23,44,29,26,2,255
            db 20,0,23,18,125,12,10,10,30,10,10,40,30,40,27,18,8,20,23,26
            db 44,29,66,2,255,45,0,24,19,125,13,17,10,13,17,10,13,10,30,18
            db 27,11,8,23,44,29,29,3,28,2,255,61,0,25,20,125,14,17,36,17
            db 25,17,36,17,13,52,18,8,23,26,44,29,29,9,3,88,2,255,69,0
            db 23,20,125,15,25,36,25,62,63,62,63,36,30,11,23,23,29,24,29,29
            db 9,22,22,0,0,26,21,125,16,25,63,25,56,33,82,71,63,52,23,29
            db 44,3,29,9,29,3,4,22,45,2,255,85,0,24,21,125,17,25,25,63
            db 56,59,39,37,8,26,29,9,3,29,9,3,9,3,22,4,66,0,0,26
            db 21,125,19,10,13,62,33,0,26,3,3,9,3,9,3,9,3,9,3,4
            db 3,22,38,2,3,27,0,26,21,2,9,51,4,4,22,4,4,22,9,9
            db 22,9,3,9,4,3,9,22,4,22,28,2,12,30,0,24,21,1,7,4
            db 4,4,4,4,3,4,9,4,3,9,4,3,9,3,4,3,4,28,28,0
            db 0,26,21,1,6,4,4,9,4,9,22,9,9,4,3,9,9,4,3,9
            db 22,4,3,28,67,2,255,85,0,23,20,1,5,4,9,9,4,9,3,4
            db 9,9,9,22,9,9,3,4,9,22,22,38,0,0,25,20,1,4,9,4
            db 9,9,9,9,22,9,9,9,9,22,9,9,22,9,22,28,51,2,255,69
            db 0,24,19,1,3,9,9,9,4,9,9,9,3,9,9,4,3,9,9,22
            db 4,22,16,2,255,55,0,23,18,1,2,9,9,9,9,9,9,9,3,4
            db 9,9,3,4,9,22,4,45,2,255,39,0,22,17,1,1,9,9,9,9
            db 9,9,9,9,3,9,4,3,9,22,51,22,2,255,17,0,19,15,1,0
            db 9,9,9,9,9,9,9,3,9,9,4,3,4,45,1,227,0,18,13,1
            db 31,9,9,9,9,9,9,3,9,4,3,4,9,2,183,19,0,15,10,1
            db 30,9,9,9,9,3,9,4,3,9,2,131,19,0,13,5,1,28,3,4
            db 21,9,5,3,19,19,19,19,255,255,255,255
map_10:     db 255,255,255,255,255,0,17,7,127,6,18,11,27,34,18,23,7,12,28,28
            db 28,28,28,20,0,16,11,126,8,18,18,18,18,27,18,11,8,20,18,2
            db 156,28,0,19,14,126,9,40,18,40,40,18,40,27,11,27,20,8,26,11
            db 2,205,28,0,20,16,126,11,10,52,40,40,10,18,52,18,18,27,11,23
            db 26,26,20,1,252,0,24,18,126,12,30,10,10,10,10,10,52,40,52,18
            db 8,20,23,26,29,3,24,3,255,29,20,0,24,19,125,12,10,17,17,10
            db 17,30,17,30,40,27,18,23,23,44,29,29,22,29,2,255,52,0,25,20
            db 125,13,17,17,25,17,36,25,17,36,30,40,8,23,26,24,29,29,9,28
            db 3,2,255,68,0,23,20,125,14,25,25,25,25,63,56,42,42,13,27,20
            db 26,29,9,29,3,9,22,38,0,0,26,21,125,15,25,25,62,56,42,71
            db 79,47,27,29,24,29,9,3,3,9,3,4,28,16,2,255,85,0,26,21
            db 125,16,25,25,62,33,72,1,26,29,9,3,9,3,9,22,9,3,4,22
            db 22,16,2,255,93,0,24,21,2,9,51,4,4,22,4,4,3,4,9,22
            db 9,3,4,9,3,4,22,4,22,38,0,0,24,21,1,7,4,4,4,4
            db 3,4,9,4,3,4,9,9,22,9,4,3,4,22,22,38,0,0,26,21
            db 1,6,4,9,22,9,4,9,9,4,9,22,9,9,22,9,9,22,4,22
            db 51,38,2,255,87,0,26,21,1,5,9,4,3,9,4,9,9,9,4,3
            db 9,4,9,3,4,4,3,51,28,28,2,255,85,0,23,20,1,4,9,9
            db 22,9,9,9,9,4,9,9,3,9,4,9,22,9,22,51,38,0,0,25
            db 20,1,3,9,9,9,3,9,4,9,9,9,9,3,4,9,9,22,4,22
            db 51,38,2,255,65,0,24,19,1,2,9,9,9,9,9,3,9,9,9,4
            db 9,3,4,9,22,4,28,51,2,255,49,0,24,18,1,1,9,9,9,9
            db 9,3,9,9,9,9,4,3,4,9,22,38,51,3,255,23,17,0,20,16
            db 1,0,9,9,9,9,9,3,9,9,9,9,22,9,4,28,9,1,243,0
            db 19,14,1,31,9,9,9,9,3,9,9,9,4,3,4,22,9,2,199,19
            db 0,16,11,1,30,9,3,9,9,9,9,4,3,4,9,2,147,19,0,17
            db 7,1,27,9,4,9,21,22,22,7,3,19,19,19,19,19,17,255,255,255
            db 255,255
map_11:     db 255,255,255,255,255,255,0,17,7,127,7,18,18,27,11,48,8,7,12,28
            db 28,28,28,28,28,0,17,12,126,9,18,40,18,27,40,18,11,27,11,23
            db 18,2,172,28,0,20,15,126,10,40,40,40,40,40,52,40,18,27,11,8
            db 20,29,8,2,221,28,0,22,17,126,11,10,10,10,40,10,30,40,40,52
            db 18,8,11,23,26,3,20,2,255,20,0,23,18,125,12,10,10,17,10,13
            db 10,17,30,10,52,18,8,26,44,29,3,28,2,255,45,0,24,19,125,13
            db 17,17,17,25,13,25,25,36,36,10,8,23,26,24,29,3,4,38,2,255
            db 61,0,25,20,125,14,25,17,25,63,62,62,82,71,42,8,26,26,9,3
            db 9,3,22,51,38,2,255,77,0,26,21,125,15,25,25,62,63,89,59,5
            db 26,29,3,9,3,9,4,3,4,22,22,51,75,2,255,85,0,26,21,2
            db 9,4,51,22,4,4,3,4,9,22,9,4,3,4,9,22,4,22,4,28
            db 16,2,255,93,0,24,21,1,7,4,22,9,4,4,9,4,9,22,9,4
            db 9,22,9,4,22,9,28,51,38,0,0,24,21,1,5,4,9,9,4,9
            db 4,9,3,4,9,9,4,3,4,9,22,4,4,28,16,0,0,26,21,1
            db 4,9,4,9,9,9,4,9,3,9,4,9,9,4,3,4,4,22,4,28
            db 16,2,255,87,0,26,21,1,3,9,9,9,4,9,9,9,9,3,4,9
            db 9,4,3,4,9,28,4,38,51,2,255,85,0,25,20,1,2,9,9,9
            db 9,9,9,9,4,9,3,9,9,4,9,22,4,4,28,16,2,255,71,0
            db 24,19,1,1,9,9,9,9,9,9,9,9,9,3,4,9,9,4,22,4
            db 28,35,2,255,55,0,23,18,1,0,9,9,9,9,9,9,9,9,9,9
            db 22,9,4,9,22,51,38,2,255,39,0,22,17,1,31,9,9,9,9,9
            db 9,9,9,9,3,4,9,4,22,51,4,2,255,17,0,20,15,1,30,9
            db 9,9,9,9,9,9,9,22,9,4,4,28,9,2,215,19,0,17,12,1
            db 29,9,9,9,9,9,4,3,9,4,28,24,2,163,19,0,17,7,1,27
            db 9,4,9,22,21,9,7,3,19,19,19,19,19,19,255,255,255,255,255,255
map_12:     db 255,255,255,255,255,255,255,0,18,8,127,7,18,18,18,18,8,91,11,7
            db 28,28,28,28,28,28,28,0,18,13,126,9,40,18,40,40,18,40,27,18
            db 11,8,23,40,2,188,28,0,21,16,126,11,10,40,30,40,40,10,40,52
            db 40,18,27,11,26,29,11,2,237,28,0,23,18,125,12,10,10,10,30,17
            db 10,17,30,17,52,40,8,23,44,3,22,44,2,255,36,0,24,19,125,13
            db 17,10,13,25,17,25,62,63,42,36,18,26,26,9,3,22,51,16,2,255
            db 61,0,25,20,125,14,17,36,25,25,62,56,71,6,69,9,29,4,3,9
            db 22,4,28,51,67,2,255,77,0,26,21,2,9,4,22,4,4,4,22,4
            db 9,22,9,4,9,22,4,4,22,4,28,35,28,2,255,84,0,26,21,1
            db 6,4,9,4,4,9,4,3,4,9,4,9,22,9,4,4,22,4,51,28
            db 67,2,255,93,0,24,21,1,5,4,9,9,4,3,9,4,9,9,4,9
            db 22,9,4,9,4,28,4,28,12,0,0,24,21,1,4,9,9,22,9,9
            db 9,9,4,9,9,4,9,22,9,4,4,22,4,51,16,0,0,26,21,1
            db 3,9,9,9,3,9,4,9,9,9,9,4,9,9,22,4,9,51,22,35
            db 16,2,255,87,0,26,21,1,2,9,9,9,9,9,3,9,9,4,9,9
            db 9,4,3,4,4,4,28,35,38,2,255,81,0,25,20,1,1,9,9,9
            db 9,9,9,3,9,9,9,4,9,9,4,22,4,4,38,67,2,255,71,0
            db 24,19,1,0,9,9,9,9,9,9,9,3,9,9,4,9,4,9,22,51
            db 28,57,2,255,55,0,23,18,1,31,9,9,9,9,9,9,9,3,9,4
            db 9,4,9,22,51,28,51,2,255,33,0,21,16,1,30,9,9,9,9,9
            db 9,3,4,9,9,4,4,22,51,4,2,231,19,0,18,13,1,29,9,9
            db 3,9,4,9,9,4,9,28,4,9,2,179,19,0,18,8,1,27,9,4
            db 3,4,4,21,22,7,19,19,19,19,19,19,19,255,255,255,255,255,255,255
map_13:     db 255,255,255,255,255,255,255,255,0,21,9,126,8,18,18,18,27,11,8,53
            db 27,9,12,28,28,28,28,28,28,28,28,0,21,15,126,10,40,40,40,40
            db 40,52,40,40,40,27,11,23,29,10,3,205,28,20,0,22,17,126,11,10
            db 10,10,10,10,10,13,10,17,13,10,27,23,24,3,67,2,255,28,0,24
            db 19,125,12,10,17,10,17,25,17,63,89,59,55,23,3,9,22,4,28,35
            db 3,2,255,52,0,25,20,2,8,4,4,4,22,4,9,4,4,3,4,4
            db 4,22,4,4,28,51,35,60,2,255,77,0,26,21,1,5,4,9,4,9
            db 4,9,4,9,4,9,4,22,9,4,4,51,22,35,38,35,2,255,84,0
            db 26,21,1,4,9,4,9,9,9,4,9,9,4,9,22,9,4,4,4,4
            db 22,51,35,67,2,255,93,0,24,21,1,3,9,9,9,4,9,9,9,9
            db 4,9,3,4,9,4,4,4,4,28,51,57,0,0,24,21,1,2,9,9
            db 9,9,9,9,9,4,9,9,9,22,9,4,4,9,51,22,35,12,0,0
            db 26,21,1,1,9,9,9,9,9,9,9,9,9,4,9,9,22,9,4,4
            db 4,51,38,57,2,255,87,0,26,21,1,0,9,9,9,9,9,9,9,9
            db 9,9,4,9,9,22,4,4,4,51,16,12,2,255,81,0,25,20,1,31
            db 9,9,9,9,9,9,9,9,9,9,4,9,4,3,4,51,4,38,78,2
            db 255,71,0,24,19,1,30,9,9,9,9,9,9,9,9,9,4,9,4,3
            db 4,51,51,38,4,2,255,49,0,22,17,1,29,9,9,9,9,9,9,4
            db 9,9,4,9,22,4,51,51,64,2,255,19,0,21,15,1,28,9,9,9
            db 4,9,9,4,9,22,4,4,51,16,24,3,199,19,17,0,21,9,1,26
            db 4,9,4,9,22,51,77,4,9,3,19,19,19,19,19,19,19,19,255,255
            db 255,255,255,255,255,255
map_14:     db 255,255,255,255,255,255,255,255,255,0,27,12,126,8,18,18,18,40,18,18
            db 8,85,18,18,23,12,12,28,28,28,28,28,28,28,28,28,28,20,0,22
            db 17,126,10,40,10,40,10,40,10,10,17,17,13,62,13,8,9,16,11,2
            db 252,20,0,25,19,1,7,4,4,4,4,4,4,4,3,4,4,4,51,4
            db 28,51,51,57,22,3,255,45,20,0,25,20,1,5,4,9,9,4,9,4
            db 9,4,9,22,4,9,4,51,4,51,51,16,51,2,255,68,0,26,21,1
            db 4,9,9,22,9,9,9,4,9,9,4,9,4,4,4,4,4,51,28,12
            db 12,2,255,84,0,26,21,1,2,9,9,9,9,9,4,9,9,9,4,9
            db 9,4,4,4,4,4,51,38,65,2,255,93,0,24,21,1,1,9,9,9
            db 9,9,9,9,9,4,9,9,4,9,4,9,51,4,51,28,57,0,0,24
            db 21,1,1,9,9,9,9,3,9,9,9,9,9,4,9,4,9,4,4,4
            db 51,35,16,0,0,26,21,1,0,9,9,9,9,9,9,9,9,3,9,4
            db 9,9,4,4,4,4,51,35,64,2,255,87,0,26,21,1,31,9,9,9
            db 9,9,9,9,9,9,9,22,9,4,9,4,51,4,51,12,57,2,255,81
            db 0,25,20,1,30,9,9,9,9,9,9,9,9,4,9,3,4,4,9,51
            db 4,51,12,51,2,255,65,0,25,19,1,29,9,9,9,9,9,4,9,9
            db 3,4,4,9,4,4,51,35,16,81,3,255,39,17,0,22,17,1,27,9
            db 9,4,9,9,4,9,4,9,4,4,4,51,38,57,9,2,243,17,0,27
            db 12,1,25,4,9,4,4,4,4,4,77,28,4,12,12,3,19,19,19,19
            db 19,19,19,19,19,19,17,255,255,255,255,255,255,255,255,255
map_15:     db 255,255,255,255,255,255,255,255,255,255,0,35,16,1,6,4,4,4,9,4
            db 4,4,4,51,4,51,35,35,65,18,16,12,28,28,28,28,28,28,28,28
            db 28,28,28,28,28,28,28,0,25,19,1,4,9,4,9,9,4,9,4,9
            db 4,9,4,4,51,4,51,35,57,35,3,255,45,20,0,25,20,1,3,9
            db 9,9,4,9,9,9,4,9,9,4,4,9,4,51,51,51,12,51,2,255
            db 68,0,26,21,1,2,9,9,9,9,9,9,9,4,9,9,4,9,4,4
            db 4,4,51,51,12,12,2,255,84,0,26,21,1,1,9,9,9,9,9,9
            db 9,9,9,4,9,9,4,4,9,51,4,51,35,65,2,255,93,0,24,21
            db 1,0,9,9,9,9,9,9,9,9,9,9,4,9,9,4,4,4,4,51
            db 35,12,0,0,24,21,1,31,9,9,9,9,9,9,9,9,9,9,4,9
            db 9,4,4,4,4,51,35,12,0,0,26,21,1,30,9,9,9,9,9,9
            db 9,9,9,4,9,9,4,4,9,51,4,51,35,65,2,255,87,0,26,21
            db 1,29,9,9,9,9,9,9,9,4,9,9,4,9,4,4,4,4,51,51
            db 12,12,2,255,81,0,25,20,1,28,9,9,9,4,9,9,9,4,9,9
            db 4,4,9,4,51,51,51,12,51,2,255,65,0,25,19,1,27,9,4,9
            db 9,4,9,4,9,4,9,4,4,51,4,51,35,57,35,3,255,39,17,0
            db 35,16,1,25,4,4,4,9,4,4,4,4,51,4,51,35,35,65,18,16
            db 3,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,255,255,255,255
            db 255,255,255,255,255,255

; Шаги между соседними клетками карты: 256 du, 256 dv
            ds (256 - ($ & 255)) & 255
book:       db 187,205,212,2,3,217,227,215,254,2,251,254,6,250,2,2,6,250,253,254
            db 255,1,3,255,1,249,0,253,4,1,251,3,1,246,254,5,249,235,5,237
            db 252,253,247,5,0,6,234,245,253,249,0,4,252,251,242,241,247,7,242,243
            db 10,255,248,248,8,8,4,7,251,252,246,244,244,243,254,9,237,0,10,239
            db 237,4,245,250,247,249,248,255,7,246,7,252,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 250,251,251,255,0,253,254,251,255,0,0,0,0,255,254,1,255,0,0,254
            db 0,1,255,255,0,0,255,255,255,255,255,254,254,255,1,0,255,253,255,255
            db 0,254,255,254,0,254,253,254,1,254,254,0,255,2,254,255,0,0,255,255
            db 255,254,0,255,255,0,254,255,254,254,254,255,0,254,2,255,253,1,0,255
            db 254,1,255,254,254,1,254,1,254,0,1,1,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
            db 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
; </donut-data>

program_end:

; Переменные, в файле они не занимают места
crumb_count equ 9
front       equ 7F00h
back        equ 7F02h
saved_sp    equ 7F04h
scene       equ 7F06h
step        equ 7F07h
frames      equ 7F08h
turn_a      equ 7F09h
turn_b      equ 7F0Ah
sin_a       equ 7F0Bh
cos_a       equ 7F0Ch
sin_b       equ 7F0Dh
cos_b       equ 7F0Eh
axis_x      equ 7F0Fh
axis_y      equ 7F10h
axis_light  equ 7F11h
light_p     equ 7F12h
light_v     equ 7F13h
light_amp   equ 7F14h
x_phase     equ 7F15h
y_phase     equ 7F16h
light_phase equ 7F17h
x_amp       equ 7F18h
y_amp       equ 7F19h
polar_v     equ 7F1Ah
polar_u     equ 7F1Bh
polar_half  equ 7F1Ch
polar_bit   equ 7F1Dh
polar_try   equ 7F1Eh
polar_cos   equ 7F1Fh
half        equ 7F20h
rings_left  equ 7F21h
ring_radius equ 7F22h
ring_high   equ 7F23h
ring_sin    equ 7F24h
ring_cos    equ 7F25h
facing      equ 7F26h
arc_left    equ 7F27h
; запись кольца: отсюда ring_size байтов
ring_width  equ 7F28h
ring_centre equ 7F29h
ring_step   equ 7F2Ah
x_page      equ 7F2Bh
y_page      equ 7F2Ch
x_shift     equ 7F2Dh
y_shift     equ 7F2Eh
light_wave  equ 7F2Fh
light_shift equ 7F30h
light_now   equ 7F31h
ring_size   equ light_now + 1 - ring_width
spin        equ 7F32h
tilt        equ 7F33h
lift        equ 7F34h
sway_step   equ 7F35h
bite_no     equ 7F36h
bite_from   equ 7F37h
crumbs_on   equ 7F38h
wave_at     equ 7F39h
map_ptr     equ 7F3Ah
u_back      equ 7F3Ch
v_back      equ 7F3Dh
row_y       equ 7F3Eh
row_up      equ 7F3Fh
row_delta   equ 7F40h
row_addr    equ 7F42h
rows_left   equ 7F44h
edge_left   equ 7F45h
edge_right  equ 7F47h
edges_left  equ 7F49h
crumbs      equ 7F4Ah
bite_start  equ 7F65h
