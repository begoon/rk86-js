; ИНТРО 3D для Радио-86РК (32 КБ, монитор mon32, без цвета).
;
; Сцены, по кругу:
;   1. Логотип:   объёмные буквы 3D среди летящих звёзд.
;   2. Космос:    икосаэдр с закраской граней, затем корабль Cobra Mk III
;                 из игры Elite, рёбрами без невидимых линий: сбивает
;                 лазерами три астероида и прыгает к Земле.
;   3. Планета:   карта Земли на шаре, день и ночь, вокруг летает Луна.
;   4. Труба:     разгон в закрученной кирпичной трубе.
;   5. Мяч:       клетчатый мяч скачет по шахматному полу.
;   6. Лабиринт:  трассировка лучей, текстуры, монстры. Идёт сам, но
;                 стрелки и пробел передают управление игроку.
;   7. Титры:     текст на плоскости, уходящей к звёздам.
; Любая другая клавиша: выход в монитор.
;
; Графика: символы 00h-17h знакогенератора рисуют четверти клетки, и код
; символа совпадает с маской четвертей:
;     01h | 02h
;     ----+----
;     10h | 04h
; Весь экран: 156x72 точки. Пять яркостей: 00h, 01h, 05h, 07h, 17h.
; ВГ75 перепрограммирован на 36 строк по 8 линий, чтобы не было щелей.
; Кадр рисуется в невидимом буфере, буферы переключаются адресом ПДП.
;
; Умножение: b * c = ((b + c)^2 - (b - c)^2) / 4 по таблице квадратов.
; Как устроена каждая сцена, написано в её начале.
;
; Память: программа, за ней рабочие таблицы сцены (scratch), с 5100h
; общие таблицы, 6000h и 6B00h: два буфера экрана, с 7700h тоже таблицы.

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
dots_x      equ row_len * 2
dots_y      equ screen_rows * 2

; Память. Всё, что ниже buf_a и выше программы, строится при запуске.
buf_b       equ 6B00h
buf_a       equ 6000h
buf_delta   equ buf_b - buf_a
stack       equ 6000h
row_tab     equ 5D00h   ; 2 страницы, буферы A и B: y -> адрес (мл. байт, +128: ст.)
sin_tab     equ 5C00h   ; sin(i * 2pi / 256) * 63
quick       equ 5B00h   ; x * x / 128, x со знаком
spans       equ 5A00h   ; границы грани: y * 2 -> левый край, правый край
vert_tab    equ 5900h   ; вершины на экране: x, +64: y, +128: z
squares     equ 5500h   ; n * n / 4 для n = 0..511: 2 страницы мл. байтов, 2 ст.
face_list   equ 5400h   ; видимые грани: следующая, яркость, адрес
face_heads  equ 5300h   ; начала списков граней по глубине
span_even   equ 5200h   ; развёрнутые циклы заливки для чётных и нечётных y
span_odd    equ 5100h
; В сценах без граней эти страницы заняты другим.
pool        equ 5100h                   ; 4 страницы
pool_2      equ 5900h                   ; 2 страницы
pool_3      equ 7700h                   ; 9 страниц: экран монитора не показывается

first_scene equ 0

            org 0
            section intro3d

start:
            lxi sp, stack
            call release_key
            lxi h, text_boot
            call print
            call build_tables
            call build_squares
            mvi b, 60
            call hold
            lxi h, text_boot_2
            call print
            mvi b, 75
            call hold

            lxi h, buf_a
            lxi b, 7600h - buf_a
            call zero
            sta turn_z              ; A = 0
            sta walk_mode
            lxi h, buf_b
            shld front
            lxi h, buf_a
            shld back
            mvi a, HIGH(row_tab)
            sta row_page
            call setup_video
            call present
            mvi a, first_scene
            sta scene

main_loop:
            lda scene
            add a
            mov e, a
            mvi d, 0
            lxi h, scenes
            dad d
            mov e, m
            inx h
            mov d, m
            mov a, d
            ora a
            jnz @run
            xra a
            sta scene
            jmp main_loop
@run:
            lxi h, @back
            push h
            xchg
            pchl
@back:
            lxi h, 1717h            ; вспышка между сценами
            call fill_back
            call present
            mvi b, 60
            call noise
            call clear_both
            lxi h, scene
            inr m
            jmp main_loop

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
            lda row_page
            xri HIGH(row_tab) ^ (HIGH(row_tab) + 1)
            sta row_page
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
            xra a                   ; нажата клавиша?
            sta kbd_cols
            lda kbd_rows
            cpi 0FFh
            rz
            lda walk_mode           ; в лабиринте часть клавиш управляет
            ora a
            jnz walk_keys

exit:
            di
            lxi sp, stack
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
caption_row equ 34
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

; Нота басовой линии на каждом втором шаге.
beat:
            lda step
            mov b, a
            ani 1
            rnz
            mov a, b
            rrc
            ani 7
            mov e, a
            mvi d, 0
            lxi h, bass
            dad d
            mov a, m
            jmp blip
bass:       db 50, 50, 37, 50, 33, 37, 44, 25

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

; HL = B * C без знака: ((b + c)^2 - (b - c)^2) / 4 по таблице квадратов.
; Портит A, D, E.
umul:
            mov a, b
            sub c
            jnc @plus
            cma
            inr a
@plus:
            mov l, a
            mvi h, HIGH(squares)
            mov e, m
            inr h
            inr h
            mov d, m
            mov a, b
            add c
            mov l, a
            mvi h, HIGH(squares)
            jnc @low
            inr h
@low:
            mov a, m
            sub e
            mov e, a
            inr h
            inr h
            mov a, m
            sbb d
            mov h, a
            mov l, e
            ret

; A = B * C / 256, B со знаком, C без знака
smul_high:
            mov a, b
            ora a
            jp @positive
            cma
            inr a
            mov b, a
            call umul
            mov a, h
            cma
            inr a
            ret
@positive:
            call umul
            mov a, h
            ret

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

negate:
            mov a, l
            cma
            mov l, a
            mov a, h
            cma
            mov h, a
            inx h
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

; HL = адрес строки точек A в невидимом буфере
row_addr:
            mov l, a
            lda row_page
            mov h, a
            mov a, m
            mov e, a
            mov a, l
            adi 128
            mov l, a
            mov h, m
            mov l, e
            ret

; ------------------------------------------------------------ таблицы ---

build_tables:
            lxi h, buf_a
            lxi d, row_tab
            call table_rows
            lxi h, buf_b
            lxi d, row_tab + 100h
            call table_rows

            ; полный период синуса из четверти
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

table_rows:
            mvi b, screen_rows
@row:
            call @entry
            call @entry
            push d
            lxi d, row_len
            dad d
            pop d
            dcr b
            jnz @row
            ret
@entry:
            mov a, l
            stax d
            mov a, e
            adi 128
            mov e, a
            mov a, h
            stax d
            mov a, e
            sui 127
            mov e, a
            ret

build_squares:
            ; squares[n] = n * n / 4; разность соседних равна (n + 1) / 2
            lxi h, squares
            lxi d, 0                ; n * n / 4
            lxi b, 0                ; n
@square:
            mov m, e
            inr h
            inr h
            mov m, d
            dcr h
            dcr h
            inx h
            inx b
            push b
            mov a, b
            rar
            mov a, c
            rar
            mov c, a                ; (n + 1) / 2 < 256, кроме последнего n
            mvi b, 0
            xchg
            dad b
            xchg
            pop b
            mov a, b
            cpi 2
            jnz @square

            ; quick[x] = (squares[|x|] + 16) / 32
            lxi h, squares
            lxi b, quick
@quick:
            mov e, m
            inr h
            inr h
            mov d, m
            dcr h
            dcr h
            push h
            lxi h, 16
            dad d
            dad h
            dad h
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
            inx h
            inr c
            mov a, c
            cpi 129
            jnz @quick
            ret
; ------------------------------------------------- объёмные тела ---
;
; Сетка: число вершин, число граней, вершины (x, y, z со знаком, длина
; вектора до 62), грани. Грань: 4 номера вершин против часовой стрелки
; (у треугольника последний повторён; бит 7 четвёртого: рисовать после всех
; прочих), нормаль (x, y, z) * 62 и порог видимости.

; Поворот на turn_y вокруг вертикали и наклон на turn_x, размер zoom
; (0..63). Строки матрицы:
;   [ cos y,          0,     sin y         ]
;   [ sin y * sin x,  cos x, -cos y * sin x ]
;   [ -sin y * cos x, sin x, cos y * cos x  ]
; Свет и взгляд не вращаются вместе с телом, поэтому в координатах тела
; это третья строка матрицы и сумма строк с весами света.
build_matrix:
            mvi h, HIGH(sin_tab)
            lda turn_y
            mov l, a
            mov d, m                ; sin y
            adi 64
            mov l, a
            mov e, m                ; cos y
            lda turn_x
            mov l, a
            mov b, m                ; sin x
            adi 64
            mov l, a
            mov c, m                ; cos x
            mov a, e
            sta mat_xx
            mov a, d
            sta mat_xz
            mov a, c
            sta mat_yy
            mov a, b
            sta mat_zy
            push d
            push b
            mov c, d
            call smul
            sta mat_yx              ; sin x * sin y
            pop b
            pop d
            push d
            push b
            mov c, e
            call smul
            cma
            inr a
            sta mat_yz              ; -sin x * cos y
            pop b
            pop d
            push d
            push b
            mov b, d
            call smul
            cma
            inr a
            sta mat_zx              ; -sin y * cos x
            pop b
            pop d
            mov b, e
            call smul
            sta mat_zz              ; cos y * cos x

            ; свет сверху, слева и спереди: (-0.35, -0.55, -0.75)
            lxi h, mat_xx
            lxi d, light
            mvi c, 3
@light:
            push b
            push d
            mov b, m                ; x
            push h
            mvi c, -22 & 0FFh
            call smul
            mov d, a
            pop h
            inx h
            inx h
            inx h
            mov b, m                ; y
            inx h
            inx h
            inx h
            mov a, m                ; z
            dcx h
            dcx h
            dcx h
            dcx h
            dcx h
            push h
            push d
            mov d, a
            mvi c, -35 & 0FFh
            call smul
            mov b, d
            mvi c, -47 & 0FFh
            pop d
            add d
            push psw
            call smul
            pop b
            add b
            pop h
            pop d
            stax d
            inx d
            pop b
            dcr c
            jnz @light

            ; взгляд и свет в тело цикла граней
            lda mat_zx
            sta view_x1 + 1
            sta view_x2 + 1
            lda mat_zy
            sta view_y1 + 1
            sta view_y2 + 1
            lda mat_zz
            sta view_z1 + 1
            sta view_z2 + 1
            lda light
            sta light_x1 + 1
            sta light_x2 + 1
            lda light + 1
            sta light_y1 + 1
            sta light_y2 + 1
            lda light + 2
            sta light_z1 + 1
            sta light_z2 + 1

            ; крен: поворот уже в плоскости экрана
            lda turn_z
            mvi h, HIGH(sin_tab)
            mov l, a
            mov b, m
            adi 64
            mov l, a
            mov a, m
            sta roll_cos_1 + 1
            sta roll_cos_2 + 1
            mov a, b
            sta roll_sin_1 + 1
            sta roll_sin_2 + 1
            lxi h, mat_xx
            mvi b, 3
roll_column:
            push b
            push h
            mov b, m
roll_cos_1: mvi c, 0
            call smul
            mov d, a
            pop h
            push h
            inx h
            inx h
            inx h
            push h
            mov b, m
roll_sin_1: mvi c, 0
            call smul
            mov e, a
            mov a, d
            sub e
            mov d, a                ; x * cos - y * sin
roll_cos_2: mvi c, 0
            call smul
            pop h
            push h
            dcx h
            dcx h
            dcx h
            mov b, m
            mov m, d
            mov d, a
roll_sin_2: mvi c, 0
            call smul
            add d                   ; x * sin + y * cos
            pop h
            mov m, a
            pop h
            inx h
            pop b
            dcr b
            jnz roll_column
            ; размер
            lda zoom
            cpi 63
            rnc
            lxi h, mat_xx
            mvi d, 9
@scale:
            mov b, m
            lda zoom
            mov c, a
            push h
            call smul
            pop h
            mov m, a
            inx h
            dcr d
            jnz @scale
            ret

; Переводит вершины сетки mesh на экран: x, y с перспективой и z.
; Произведения берутся из quick: a * b / 32 = quick[a + b] - quick[a - b].
transform:
            lda mat_xx
            sta xx1 + 1
            sta xx2 + 1
            lda mat_xz
            sta xz1 + 1
            sta xz2 + 1
            lda mat_yx
            sta yx1 + 1
            sta yx2 + 1
            lda mat_yy
            sta yy1 + 1
            sta yy2 + 1
            lda mat_yz
            sta yz1 + 1
            sta yz2 + 1
            lda mat_zx
            sta zx1 + 1
            sta zx2 + 1
            lda mat_zy
            sta zy1 + 1
            sta zy2 + 1
            lda mat_zz
            sta zz1 + 1
            sta zz2 + 1
            lda center_x
            sta center_x1 + 1
            lda center_y
            sta center_y1 + 1
            lhld mesh
            mov a, m
            sta vert_left
            inx h
            inx h
            shld vert_src
            xra a
            sta vert_no
next_vertex:
            lhld vert_src
            mov b, m
            inx h
            mov c, m
            inx h
            mov a, m
            inx h
            shld vert_src
            sta vert_z
            mvi h, HIGH(quick)

            ; x
xx1:        mvi a, 0
            add b
            mov l, a
            mov e, m
xx2:        mvi a, 0
            sub b
            mov l, a
            mov a, e
            sub m
            mov d, a
            lda vert_z
xz1:        adi 0
            mov l, a
            mov e, m
            lda vert_z
xz2:        sui 0
            mov l, a
            mov a, e
            sub m
            add d
            sta vert_x

            ; y
yx1:        mvi a, 0
            add b
            mov l, a
            mov e, m
yx2:        mvi a, 0
            sub b
            mov l, a
            mov a, e
            sub m
            mov d, a
yy1:        mvi a, 0
            add c
            mov l, a
            mov e, m
yy2:        mvi a, 0
            sub c
            mov l, a
            mov a, e
            sub m
            add d
            mov d, a
            lda vert_z
yz1:        adi 0
            mov l, a
            mov e, m
            lda vert_z
yz2:        sui 0
            mov l, a
            mov a, e
            sub m
            add d
            sta vert_y

            ; z
zx1:        mvi a, 0
            add b
            mov l, a
            mov e, m
zx2:        mvi a, 0
            sub b
            mov l, a
            mov a, e
            sub m
            mov d, a
zy1:        mvi a, 0
            add c
            mov l, a
            mov e, m
zy2:        mvi a, 0
            sub c
            mov l, a
            mov a, e
            sub m
            add d
            mov d, a
            lda vert_z
zz1:        adi 0
            mov l, a
            mov e, m
            lda vert_z
zz2:        sui 0
            mov l, a
            mov a, e
            sub m
            add d

            adi 128
            mov b, a
            lxi h, vert_tab + 128
            lda vert_no
            add l
            mov l, a
            mov m, b
            ; перспектива
            mov a, b
            rrc
            rrc
            ani 3Fh
            mov e, a
            mvi d, 0
            lxi h, zoom_x
            dad d
            mov c, m
            lxi h, zoom_y
            dad d
            mov a, m
            sta vert_zoom
            lda vert_x
            mov b, a
            call smul_high
center_x1:  adi 0
            mov b, a
            lxi h, vert_tab
            lda vert_no
            mov l, a
            mov m, b
            lda vert_zoom
            mov c, a
            lda vert_y
            mov b, a
            call smul_high
center_y1:  adi 0
            mov b, a
            lxi h, vert_tab + 64
            lda vert_no
            add l
            mov l, a
            mov m, b
            lxi h, vert_no
            inr m
            lxi h, vert_left
            dcr m
            jnz next_vertex
            ret

; Отбирает грани, повёрнутые к зрителю, считает их яркость и рисует от
; дальних к ближним. Вызывается сразу после transform.
draw_faces:
            lhld mesh
            inx h
            mov a, m
            ora a
            jm draw_wire
            sta face_left
            lhld vert_src           ; грани лежат сразу за вершинами
            mvi a, 4
            sta face_free
next_face:
            shld face_ptr
            lxi d, 4
            dad d
            call face_side
            jnc face_done           ; отвёрнута
light_x1:   mvi a, 0
            add b
            mov l, a
            mov e, m
light_x2:   mvi a, 0
            sub b
            mov l, a
            mov a, e
            sub m
            mov d, a
light_y1:   mvi a, 0
            add c
            mov l, a
            mov e, m
light_y2:   mvi a, 0
            sub c
            mov l, a
            mov a, e
            sub m
            add d
            mov d, a
            lda normal_z
light_z1:   adi 0
            mov l, a
            mov e, m
            lda normal_z
light_z2:   sui 0
            mov l, a
            mov a, e
            sub m
            add d
            jp @lit
            xra a
@lit:
            rrc
            rrc
            rrc
            rrc
            ani 7
            inr a                   ; яркость 1..8
            mov b, a

            ; глубина: z двух противоположных вершин, 0..63. Грани собираются
            ; в списки по глубине, чтобы не сортировать.
            lhld face_ptr
            mov e, m
            inx h
            inx h
            mov c, m
            inx h
            mov d, m
            mvi h, HIGH(vert_tab)
            mov a, e
            adi 128
            mov l, a
            mov e, m
            mov a, c
            adi 128
            mov l, a
            mov a, m
            add e
            rar
            rrc
            rrc
            ani 3Fh
            mov c, a
            mov a, d
            ral
            mov a, c
            jc @last                ; грань с битом 7 рисуется последней
            adi 64
@last:
            ; запись: следующая в списке, яркость, адрес грани
            mvi h, HIGH(face_heads)
            mov l, a
            lda face_free
            mov c, m
            mov m, a
            mov l, a
            inr h
            mov m, c
            inr l
            mov m, b
            inr l
            xchg
            lhld face_ptr
            xchg
            mov m, e
            inr l
            mov m, d
            inr l
            mov a, l
            sta face_free
face_done:
            lhld face_ptr
            lxi d, 8
            dad d
            xchg
            lxi h, face_left
            dcr m
            xchg
            jnz next_face

            ; от дальних списков к ближним
            lxi h, face_heads + 127
@list:
            mov a, m
            ora a
            jnz @found
            dcr l
            jp @list
            ret
@found:
            mvi m, 0
            push h
@draw:
            mvi h, HIGH(face_list)
            mov l, a
            mov c, m
            inr l
            mov b, m
            inr l
            mov e, m
            inr l
            mov d, m
            xchg
            push b
            call draw_poly
            pop b
            mov a, c
            ora a
            jnz @draw
            pop h
            jmp @list

; HL = нормаль и порог грани. CF = 1, если грань повёрнута к зрителю.
face_side:
            mov b, m                ; нормаль
            inx h
            mov c, m
            inx h
            mov a, m
            inx h
            sta normal_z
            mov a, m
            sta threshold + 1
            mvi h, HIGH(quick)
view_x1:    mvi a, 0
            add b
            mov l, a
            mov e, m
view_x2:    mvi a, 0
            sub b
            mov l, a
            mov a, e
            sub m
            mov d, a
view_y1:    mvi a, 0
            add c
            mov l, a
            mov e, m
view_y2:    mvi a, 0
            sub c
            mov l, a
            mov a, e
            sub m
            add d
            mov d, a
            lda normal_z
view_z1:    adi 0
            mov l, a
            mov e, m
            lda normal_z
view_z2:    sui 0
            mov l, a
            mov a, e
            sub m
            add d
            adi 128
threshold:  cpi 0
            ret

; Рисует только рёбра. Ребро видно, если видна хотя бы одна из двух его
; граней: для выпуклого корпуса этого достаточно.
draw_wire:
            ani 7Fh
            mov b, a
            lhld vert_src
            lxi d, face_list
@face:
            push b
            push d
            push h
            call face_side
            sbb a
            pop h
            lxi d, 4
            dad d
            pop d
            pop b
            stax d
            inx d
            dcr b
            jnz @face
            mov b, m                ; рёбра
            inx h
@edge:
            push b
            mov b, m
            inx h
            mov c, m
            inx h
            mov d, m
            inx h
            push h
            mvi h, HIGH(face_list)
            mov a, d
            ani 0Fh
            mov l, a
            mov e, m
            mov a, d
            rrc
            rrc
            rrc
            rrc
            ani 0Fh
            mov l, a
            mov a, m
            ora e
            jz @hidden
            mvi h, HIGH(vert_tab)
            mov l, b
            mov b, m
            mov a, l
            adi 64
            mov l, a
            mov d, m
            mov l, c
            mov c, m
            mov a, l
            adi 64
            mov l, a
            mov e, m
            mov a, c                ; (B, D) - (C, E)
            mov c, d
            mov d, a
            call line
@hidden:
            pop h
            pop b
            dcr b
            jnz @edge
            ret

; Отрезок из точки (B, C) в точку (D, E), алгоритм Брезенхэма. В цикле
; HL = клетка, C = бит точки, D = ошибка, B = сколько точек осталось.
line:
            mov a, d
            sub b
            jnc @right
            mov a, b                ; всегда слева направо
            mov b, d
            mov d, a
            mov a, c
            mov c, e
            mov e, a
            mov a, d
            sub b
@right:
            mov d, a                ; dx
            mov a, e
            sub c
            lxi h, line_down
            jnc @down
            cma
            inr a
            lxi h, line_up
@down:
            mov e, a                ; dy
            shld line_y_1 + 1
            shld line_y_2 + 1
            push d
            mov a, c
            call row_addr
            mov a, c
            rar
            mvi c, 01h
            jnc $+5
            mvi c, 10h
            mov a, b
            ora a
            rar
            mov e, a
            mvi d, 0
            dad d
            cc line_toggle
            pop d
            mov a, d
            cmp e
            jc line_tall
            ; пологий: каждый шаг вправо
            sta line_dx_1 + 1
            mov b, a
            inr b
            mov a, e
            sta line_dy_1 + 1
            mov a, d
            ora a
            rar
            mov d, a
            call line_mask
line_flat:
            mov a, m
            ora c
            mov m, a
            dcr b
            rz
            mov a, c                ; точка справа
            xra e
            mov c, a
            ani 11h
            jz $+4
            inx h
            mov a, d
line_dy_1:  sui 0
            mov d, a
            jnc line_flat
line_dx_1:  adi 0
            mov d, a
line_y_1:   call 0
            jmp line_flat
line_tall:
            sta line_dx_2 + 1
            mov a, e
            sta line_dy_2 + 1
            mov b, a
            inr b
            ora a
            rar
            mov d, a
            call line_mask
line_steep:
            mov a, m
            ora c
            mov m, a
            dcr b
            rz
line_y_2:   call 0
            mov a, d
line_dx_2:  sui 0
            mov d, a
            jnc line_steep
line_dy_2:  adi 0
            mov d, a
            mov a, c                ; точка справа
            xra e
            mov c, a
            ani 11h
            jz $+4
            inx h
            jmp line_steep

; E = 03h или 14h: им меняются левая и правая точки в этой половине клетки.
line_mask:
            mov a, c
            ani 03h
            mvi e, 03h
            rnz
            mvi e, 14h
            ret

line_toggle:
            mov a, c
            ani 03h
            mov a, c
            jz @bottom
            xri 03h
            mov c, a
            ret
@bottom:
            xri 14h
            mov c, a
            ret

line_down:
            mov a, c
            ani 03h
            jnz line_half
            push d
            lxi d, row_len
            dad d
            pop d
line_half:
            mov a, e
            xri 17h                 ; 03h <-> 14h
            mov e, a
            mov a, c                ; 01h <-> 10h, 02h <-> 04h
            ani 11h
            mov a, c
            jz @right
            xri 11h
            mov c, a
            ret
@right:
            xri 06h
            mov c, a
            ret

line_up:
            mov a, c
            ani 03h
            jz line_half
            push d
            lxi d, -row_len & 0FFFFh
            dad d
            pop d
            jmp line_half

; Рисует четырёхугольник: HL = номера вершин, B = яркость 0..8.
draw_poly:
            push h
            mov e, b
            mvi d, 0
            lxi h, shades
            dad d
            mov a, m
            mov b, a
            ani 03h
            sta even_pattern + 1
            ani 02h
            sta even_left + 1
            mov a, b
            ani 01h
            sta even_right + 1
            mov a, b
            ani 14h
            sta odd_pattern + 1
            ani 04h
            sta odd_left + 1
            mov a, b
            ani 10h
            sta odd_right + 1
            pop h

            ; координаты вершин, первая повторяется в конце
            lxi d, poly
            mvi b, 4
@corner:
            mov a, m
            inx h
            push h
            ani 7Fh
            mov l, a
            mvi h, HIGH(vert_tab)
            mov c, m
            adi 64
            mov l, a
            mov a, m
            xchg
            mov m, c
            inx h
            mov m, a
            inx h
            xchg
            pop h
            dcr b
            jnz @corner
            lhld poly
            shld poly + 8

            ; верх и низ
            lxi h, poly + 1
            mov b, m
            mov c, m
            mvi d, 3
@extent:
            inx h
            inx h
            mov a, m
            cmp b
            jnc @not_top
            mov b, a
@not_top:
            cmp c
            jc @not_bottom
            mov c, a
@not_bottom:
            dcr d
            jnz @extent
            mov a, c
            sub b
            rz                      ; повёрнута ребром
            inr a
            sta poly_rows
            mov c, a
            mov a, b
            sta poly_top
            add a
            mov l, a
            mvi h, HIGH(spans)
            mov a, c
            lxi b, 255
@reset:
            mov m, c
            inr l
            mov m, b
            inr l
            dcr a
            jnz @reset

            lhld poly
            xchg
            lhld poly + 2
            call edge
            lhld poly + 2
            xchg
            lhld poly + 4
            call edge
            lhld poly + 4
            xchg
            lhld poly + 6
            call edge
            lhld poly + 6
            xchg
            lhld poly + 8
            call edge
            jmp fill_poly

; Записывает в spans ребро от (E, D) до (L, H). Обход против часовой
; стрелки: вниз идёт левый край, вверх правый.
edge:
            mov a, h
            sub d
            rz
            mvi c, 0
            jnc @down
            cma
            inr a
            xchg                    ; поменять концы
            inr c
@down:
            sta edge_dy
            mov b, a
            mov a, d
            add a
            ora c
            mov c, a                ; место в spans
            add b
            add b
            adi 2
            sta @last + 1
            push b
            mov d, e                ; x верхнего конца
            mov a, l
            sub e
            jc @left
            jz @vertical
            call slope
            pop b
            jmp @start
@vertical:
            pop b
            lxi h, 0
            jmp @start
@left:
            cma
            inr a
            call slope
            pop b
            mov a, l
            cma
            mov l, a
            mov a, h
            cma
            mov h, a
            inx h
@start:
            mvi b, HIGH(spans)
            mvi e, 80h
            xchg
@loop:
            mov a, h
            stax b
            dad d
            inr c
            inr c
            mov a, c
@last:      cpi 0
            jnz @loop
            ret

; HL = A * 256 / edge_dy, D сохраняется
slope:
            mov b, a
            lda edge_dy
            dcr a
            mov h, b
            mvi l, 0
            rz
            inr a
            add a
            push d
            lxi h, inverse
            mov e, a
            mvi d, 0
            dad d
            mov c, m                ; 65536 / dy
            inx h
            mov a, m
            push psw
            call umul
            mov a, h
            pop h
            push psw
            mov c, h
            call umul
            pop psw
            pop d
            add l
            mov l, a
            rnc
            inr h
            ret

; Заливает poly_rows строк со строки poly_top. Края строк снимаются
; стеком. Байт экрана: чётная строка занимает биты 03h, нечётная 14h,
; поэтому для них две копии одного кода.
fill_poly:
            lda poly_top
            push psw
            call row_addr
            shld fill_row
            pop psw
            lxi h, 0
            dad sp
            shld saved_sp
            mov l, a
            add a
            mov c, a
            mov a, l
            lxi h, spans
            mvi b, 0
            dad b
            sphl
            rar
            jc fill_odd

fill_even:
            pop b                   ; C = левый край, B = правый
            mov a, b
            sub c
            jc even_next
            lhld fill_row
            mov a, c
            ora a
            rar
            mov e, a
            mvi d, 0
            dad d
            mov a, b
            ora a
            rar
            sub e
            jz even_single
            mov d, a                ; клеток между краями
            mov a, c
            rar
            jnc even_whole
            mov a, m
            ani 15h
even_left:  ori 0
            mov m, a
            inx h
            dcr d
even_whole:
            mov a, b
            rar
            mov a, d
            jnc @partial
            inr a
            mov d, a
@partial:
            add a
            add a
            add d
            cma
            adi LOW(span_even + span_copies * 5) + 1
            sta even_jump + 1
            mvi d, 14h
even_pattern: mvi e, 0
even_jump:  jmp span_even
even_done:
            mov a, b
            rar
            jc even_next
            mov a, m
            ani 16h
even_right: ori 0
            mov m, a
even_next:
            lxi h, poly_rows
            dcr m
            jz fill_end_poly

fill_odd:
            pop b
            mov a, b
            sub c
            jc odd_next
            lhld fill_row
            mov a, c
            ora a
            rar
            mov e, a
            mvi d, 0
            dad d
            mov a, b
            ora a
            rar
            sub e
            jz odd_single
            mov d, a
            mov a, c
            rar
            jnc odd_whole
            mov a, m
            ani 13h
odd_left:   ori 0
            mov m, a
            inx h
            dcr d
odd_whole:
            mov a, b
            rar
            mov a, d
            jnc @partial
            inr a
            mov d, a
@partial:
            add a
            add a
            add d
            cma
            adi LOW(span_odd + span_copies * 5) + 1
            sta odd_jump + 1
            mvi d, 03h
odd_pattern: mvi e, 0
odd_jump:   jmp span_odd
odd_done:
            mov a, b
            rar
            jc odd_next
            mov a, m
            ani 07h
odd_right:  ori 0
            mov m, a
odd_next:
            lhld fill_row
            lxi d, row_len
            dad d
            shld fill_row
            lxi h, poly_rows
            dcr m
            jnz fill_even
fill_end_poly:
            lhld saved_sp
            sphl
            ret

; Оба края в одной клетке.
even_single:
            mov a, c
            rar
            mvi d, 03h
            jnc @from_left
            mvi d, 02h
@from_left:
            mov a, b
            rar
            mov a, d
            jc @to_right
            ani 01h
@to_right:
            mov d, a
            lda even_pattern + 1
            xra m
            ana d
            xra m
            mov m, a
            jmp even_next
odd_single:
            mov a, c
            rar
            mvi d, 14h
            jnc @from_left
            mvi d, 04h
@from_left:
            mov a, b
            rar
            mov a, d
            jc @to_right
            ani 10h
@to_right:
            mov d, a
            lda odd_pattern + 1
            xra m
            ana d
            xra m
            mov m, a
            jmp odd_next

span_copies equ 50

; Узоры девяти яркостей: символ с 0..4 точками
shades:     db 00h, 01h, 01h, 05h, 05h, 07h, 07h, 17h, 17h

; Развёрнутые циклы заливки и пустые списки граней. Эти страницы нужны и
; другим сценам, поэтому готовятся перед каждой сценой с гранями.
build_spans:
            ; тело заливки: копии «mov a, m / ana d / ora e / mov m, a / inx h»
            lxi h, face_heads
            lxi b, 128
            call zero
            mvi b, star_count * 4
@stars:
            mvi m, 0FFh             ; все звёзды родятся заново
            inx h
            dcr b
            jnz @stars
            mvi a, 2
            sta star_speed
            lxi h, span_even
            lxi d, even_done
            call @spans
            lxi h, span_odd
            lxi d, odd_done
@spans:
            mvi b, span_copies
@copy:
            mvi m, 7Eh
            inx h
            mvi m, 0A2h
            inx h
            mvi m, 0B3h
            inx h
            mvi m, 77h
            inx h
            mvi m, 23h
            inx h
            dcr b
            jnz @copy
            mvi m, 0C3h
            inx h
            mov m, e
            inx h
            mov m, d
            ret

; ------------------------------------------------- 1. логотип и тела ---

scene_logo:
            call build_spans
            lxi h, mesh_logo
            shld mesh
            xra a
            sta zoom
            sta step
            sta turn_x
            mvi a, 128
            sta turn_y
            mvi a, dots_x / 2
            sta center_x
            mvi a, 33
            sta center_y
            lxi h, text_logo
            call put_caption
            mvi b, 0
@loop:
            push b
            call draw_object
            ; из глубины
            lda zoom
            cpi 60
            jnc @full
            adi 7
            sta zoom
            cpi 60
            jc @full
            mvi b, 60               ; долетел: удар
            call noise
@full:
            lda turn_y
            adi 10
            sta turn_y
            lda step
            add a
            mov l, a
            mvi h, HIGH(sin_tab)
            mov a, m
            ora a
            mov b, a
            ral
            mov a, b
            rar
            mov b, a
            ral
            mov a, b
            rar
            sta turn_x              ; покачивание
            pop b
            dcr b
            mov a, b
            cpi 256 - 38
            jnz @loop
            ret

; Один кадр с телом mesh.
draw_object:
            call build_matrix
            call transform
            lxi h, 0
            mvi a, 51               ; 34 строки
            call fill_part
            call fly_stars
            call draw_faces
            call beat
            call present
            lxi h, step
            inr m
            ret

scene_solids:
            call build_spans
            lxi h, mesh_ico
            lxi d, text_ico
            call show_solid

            ; корабль: вид сзади, скользит из стороны в сторону с креном
            lxi h, mesh_ship
            lxi d, text_ship
            call new_body
@fly:
            lxi h, 0
            mvi a, 51
            call fill_part
            call fly_stars
            lda zoom
            push psw
            lda step
            cpi 96
            cc asteroid
            pop psw
            sta zoom

            lxi h, mesh_ship
            shld mesh
            mvi a, 24
            sta turn_x              ; немного сверху
            lda step
            mov b, a
            add a
            add a
            add b
            mov b, a                ; место на синусоиде
            call half_sine
            adi dots_x / 2
            sta center_x
            mov a, b
            adi 64
            call half_sine          ; скорость вбок: крен и поворот носа
            call halve
            mov b, a
            adi 128
            sta turn_y
            mov a, b
            call halve
            add b
            sta turn_z
            mvi b, 48
            lda step
            cpi 96
            jc $+5
            mvi b, 0                ; уходит вдаль, к точке схода
            lxi h, zoom
            mov a, m
            cmp b
            jz @steady
            mvi c, 4
            jc $+5
            mvi c, -4 & 0FFh
            add c
            mov m, a
@steady:
            rrc
            rrc
            ani 0Fh
            adi 34
            sta center_y
            call draw_moon
            lda step                ; залп перед самым взрывом
            ani 1Fh
            sui 18
            cpi 4
            cc fire
            call beat
            call present
            lxi h, step
            inr m
            mov a, m
            cpi 108
            jnz @fly
            xra a
            sta turn_z

            ; прыжок: следы звёзд не стираются
            mvi a, 14
            sta star_speed
            mvi b, 26
@jump:
            push b
            mov a, b
            add a
            call blip               ; всё выше и выше
            call fly_stars
            call present
            pop b
            dcr b
            jnz @jump
            ret

; Тело HL с подписью DE прилетает, кружит и улетает.
show_solid:
            call new_body
            mvi b, 60               ; кадров
@loop:
            push b
            call draw_object
            pop b
            push b
            mov a, b
            cpi 11
            lda zoom
            mov c, a
            jc @away
            ; то ближе, то дальше: размер 46 + sin / 4
            lda step
            mov b, a
            add a
            add b
            add a
            call half_sine
            ora a
            mov b, a
            ral
            mov a, b
            rar
            adi 46
            mov b, a
            mov a, c
            adi 6
            cmp b
            jc @size
            mov a, b
@size:
            sta zoom
            ; вдали выше, вблизи ниже
            ora a
            rar
            adi 3
            sta center_y
            lda step                ; и из стороны в сторону
            add a
            add a
            call half_sine
            adi dots_x / 2
            sta center_x
            jmp @turn
@away:
            sui 6
            jnc $+4
            xra a
            sta zoom
@turn:
            lda turn_y
            adi 6
            sta turn_y
            lda turn_x
            adi 5
            sta turn_x
            pop b
            dcr b
            jnz @loop
            ret

; Очередной астероид: 22 кадра приближается, потом разлетается.
asteroid:
            lda step
            rlc
            rlc
            rlc
            ani 7
            add a
            mov e, a
            mvi d, 0
            lxi h, asteroid_places
            dad d
            mov a, m
            sta center_x
            sta target_dots
            inx h
            mov a, m
            sta center_y
            sta target_dots + 1
            lda step
            ani 1Fh
            sui 22
            jnc burst
            adi 22 + 3
            sta zoom
            lda step
            add a
            add a
            add a
            sta turn_x
            sta turn_y
            xra a
            sta turn_z
            lxi h, mesh_ico
            shld mesh
            jmp draw_moon
asteroid_places: db 104, 19, 48, 19, 100, 19

; Взрыв: двенадцать осколков летят от середины, A = кадр.
burst:
            mov b, a
            add a
            add b
            add a
            adi 4
            mov c, a                ; расстояние
            mvi b, 40
            push b
            call noise
            pop b
            mvi b, 12
@ray:
            push b
            mov a, b
            add a
            add a
            add b
            add a
            add a
            add b                   ; угол = номер * 21
            mov b, a
            push b
            call @dot
            pop b
            push d
            mov a, c
            adi 12
            mov c, a
            call @dot
            pop b
            call line
            pop b
            dcr b
            jnz @ray
            ret
@dot:
            call polar
            lxi h, target_dots + 1
            add m
            mov e, a
            dcx h
            mov a, d
            add m
            mov d, a
            ret

; Угол B и расстояние C -> D = смещение по x, A = по y. C цел.
polar:
            mvi h, HIGH(sin_tab)
            mov l, b
            mov b, m
            mov a, l
            adi 64
            mov l, a
            mov a, m
            push psw
            call smul_high
            sta star_y
            pop psw
            mov b, a
            call smul_high
            mov b, a                ; x * 1.25: точка уже, чем выше
            call halve
            call halve
            add b
            mov d, a
            lda star_y
            ret

; A = A / 2 со знаком. Портит E.
halve:
            mov e, a
            ral
            mov a, e
            rar
            ret

; Два луча от крыльев корабля к астероиду.
fire:
            rlc
            rlc
            rlc
            adi 4
            call blip
            lxi h, vert_tab + 3
            call @beam
            lxi h, vert_tab + 4
@beam:
            mov b, m
            mov a, l
            adi 64
            mov l, a
            mov c, m
            lhld target_dots
            mov d, l
            mov e, h
            jmp line

; Новое тело HL с подписью DE, пока бесконечно маленькое.
new_body:
            shld mesh
            push d
            call clear_caption
            pop h
            call put_caption
            xra a
            sta zoom
            sta step
            ret

; A = sin(A) * 31
half_sine:
            mvi h, HIGH(sin_tab)
            mov l, a
            mov a, m
            ral
            mov a, m
            rar
            ret

; Звёзды летят навстречу. Запись: угол, расстояние от середины экрана и
; прошлая точка (x = 0FFh: ещё нет). Рисуется след от прошлой точки.
star_count  equ 14
star_tab    equ face_heads + 128

fly_stars:
            lxi h, star_tab
            mvi b, star_count
@star:
            push b
            push h
            mov b, m
            inx h
            mov a, m                ; чем дальше от середины, тем быстрее
            rrc
            rrc
            rrc
            ani 1Fh
            add m
            jc @born
            mov c, a
            lda star_speed
            add c
            jc @born
            mov m, a
            mov c, a
            inx h
            push h
            call polar
            adi 33
            cpi 67
            jnc @out
            mov e, a
            mov a, d
            adi dots_x / 2
            mov d, a
            pop h
            mov b, m
            mov m, d
            inx h
            mov c, m
            mov m, e
            mov a, b
            inr a
            cnz line
            jmp @next
@out:
            pop h
@born:
            call random
            xchg
            pop h
            push h
            mov m, e
            inx h
            mov a, d
            ani 3Fh
            adi 8
            mov m, a
            inx h
            mvi m, 0FFh
@next:
            pop h
            lxi b, 4
            dad b
            pop b
            dcr b
            jnz @star
            ret
; ----------------------------------------------------------- планета ---
;
; Для каждой клетки диска известна её долгота относительно середины шара.
; Поворот прибавляется к долготе, и символ берётся прямо с карты. Луна:
; тот же икосаэдр, что и в сцене с телами.

g_map       equ scratch                 ; 30 строк по 128 символов
g_disc      equ scratch + 0F00h         ; долготы; 80h: дальше ночь, 81h: край
globe_rows  equ 30
globe_top   equ 2

scene_globe:
            call build_spans
            lxi h, text_globe
            call put_caption
            call globe_tables
            xra a
            sta step
@frame:
            lxi h, 0
            mvi a, 51
            call fill_part
            mvi b, 40
            mvi c, HIGH(tunnel_rows * row_len)
            call draw_stars
            call moon
            lda moon_depth
            ora a
            cp draw_moon            ; за планетой
            call draw_globe
            lda moon_depth
            ora a
            cm draw_moon            ; перед планетой
            call beat
            call present
            lxi h, step
            inr m
            mov a, m
            cpi 96
            jnz @frame
            ret

globe_tables:
            ; карта: пары точек (верхняя, нижняя) -> символы. Левая половина
            ; клетки берётся от прошлой долготы, правая от этой.
            lxi d, earth_map
            lxi h, g_map
@byte:
            ldax d
            inx d
            mvi c, 4
@longitude:
            rlc
            rlc
            push psw
            ani 3
            push d
            mov e, a
            lda globe_previous
            mov d, a
            mov a, e
            sta globe_previous
            mvi b, 0
            rar                     ; нижняя точка
            jnc $+5
            mvi b, 04h
            rar
            jnc $+7
            mov a, b
            ori 02h
            mov b, a
            mov a, d
            rar
            jnc $+9
            push psw
            mov a, b
            ori 10h
            mov b, a
            pop psw
            rar
            jnc $+4
            inr b
            pop d
            mov a, b
            ora a
            jnz $+4
            inr b                   ; океан
            mov m, b
            inx h
            pop psw
            dcr c
            jnz @longitude
            mov a, h
            cpi HIGH(g_disc)
            jnz @byte

            ; долготы: угол, синус которого равен x / полуширину строки
            lxi h, g_disc
            xra a
@row:
            sta globe_row
            push h
            call globe_half_width
            mov b, a
            mov c, a
            add a
            mov e, a
            mvi d, 0
            lxi h, inverse
            dad d
            mov e, m
            inx h
            mov d, m                ; 65536 / ширина: шаг синуса 8.8
            mov h, d
            mov l, e
            ora a
            mov a, h
            rar
            mov h, a
            mov a, l
            rar
            mov l, a
            mov a, c
            push psw                ; счётчик клеток
            xra a
            sta globe_angle
            lxi b, texel
@cell:
            push b
            push h
            mov b, h
            lda globe_angle
@angle:
            mov c, a
            push d
            mov e, a
            mvi d, 0
            lxi h, sine_quarter
            dad d
            pop d
            mov a, m
            cmp b
            mov a, c
            jnc @reached
            inr a
            jmp @angle
@reached:
            sta globe_angle
            pop h
            pop b
            rrc
            rrc
            ani 1Fh
            stax b
            inx b
            dad d
            pop psw
            dcr a
            push psw
            jnz @cell
            pop psw
            call globe_half_width
            pop h
            mov b, a
            lxi d, texel
            add e
            mov e, a
            jnc $+4
            inr d
            mov c, b
@left:
            dcx d
            ldax d
            cma
            adi 32
            mov m, a
            inx h
            dcr c
            jnz @left
            ; граница ночи
            mvi c, 0
@right:
            ldax d
            inx d
            adi 32
            cpi 47
            jc @day
            inr c
            dcr c
            jnz @day
            inr c
            mvi m, 80h
            inx h
@day:
            mov m, a
            inx h
            dcr b
            jnz @right
            mvi m, 81h
            inx h
            lda globe_row
            inr a
            cpi globe_rows
            jnz @row
            ret

; A = полуширина строки globe_row
globe_half_width:
            lda globe_row
            cpi 15
            jc $+6
            cma
            adi 30
            mov e, a
            mvi d, 0
            lxi h, globe_width
            dad d
            mov a, m
            ret

draw_globe:
            lda step
            add a
            cma                     ; вращение на восток, начиная с Африки
            sui 80
            ani 7Fh
            sta globe_day + 1
            sta globe_night + 1
            xra a
            sta globe_row
            lxi h, g_disc
globe_line:
            push h
            call globe_half_width
            mov c, a
            lda globe_row
            adi globe_top
            add a
            call row_addr
            mvi a, row_len / 2
            sub c
            mov c, a
            mvi b, 0
            dad b
            mov b, h
            mov c, l
            ; две строки карты на страницу: AND 7Fh или OR 80h
            lda globe_row
            ora a
            rar
            lxi h, 7FE6h
            jnc $+6
            lxi h, 80F6h
            shld globe_day + 2
            shld globe_night + 2
            adi HIGH(g_map)
            mov d, a
            pop h
globe_lit:
            mov a, m
            inx h
            ora a
            jm globe_mark
globe_day:  adi 0
            ani 7Fh
            mov e, a
            ldax d
            stax b
            inx b
            jmp globe_lit
globe_mark:
            rar
            jc globe_edge
globe_dark:
            mov a, m
            inx h
            ora a
            jm globe_edge
globe_night: adi 0
            ani 7Fh
            mov e, a
            ldax d
            ani 04h
            stax b
            inx b
            jmp globe_dark
globe_edge:
            lda globe_row
            inr a
            sta globe_row
            cpi globe_rows
            jnz globe_line
            ret

; B звёзд в первых C * 256 клетках. Они всегда на одних местах: датчик
; каждый раз запускается с одного числа.
draw_stars:
            lxi h, 1986
            shld seed
@star:
            call random
            mov a, h
            ani 0Fh
            mov h, a
            cmp c
            jnc @next
            xchg
            lhld back
            dad d
            lda step                ; небо плывёт
            mov e, a
            mvi d, 0
            dad d
            mvi m, '.'
@next:
            dcr b
            jnz @star
            ret

; Место Луны на орбите: 1.5 оборота за сцену.
moon:
            lda step
            mov b, a
            add a
            add b
            sta turn_y
            mov c, a
            mov l, a
            mvi h, HIGH(sin_tab)
            mov a, m
            adi dots_x / 2
            sta center_x
            mov a, c
            adi 64
            mov l, a
            mov a, m
            sta moon_depth          ; больше нуля: дальше планеты
            mov c, a
            ral
            mov a, c
            rar
            mov c, a
            ral
            mov a, c
            rar
            mov c, a                ; / 4
            mvi a, 34
            sub c
            sta center_y
            mov a, c
            ral
            mov a, c
            rar
            mov c, a
            mvi a, 17
            sub c
            sta zoom
            lxi h, mesh_ico
            shld mesh
            ret

draw_moon:
            call build_matrix
            call transform
            jmp draw_faces
; ------------------------------------------------------------ труба ---
;
; Для каждой клетки экрана заранее известны кольцо (расстояние до центра)
; и угол, то есть адрес символа в развёртке трубы 32 кольца x 32 угла.
; Каждый кадр пересчитывается только развёртка (1 Кбайт), а экран
; заполняется по таблице адресов: POP H / MOV A,M / STAX D / INX D.

t_cells     equ scratch                 ; адреса, по слову на клетку
t_wrap      equ pool_3                  ; развёртка
t_chars     equ pool                    ; кирпич 8x8 в трёх яркостях
tunnel_rows equ 34

scene_tunnel:
            lxi h, text_tunnel
            call put_caption
            call tunnel_tables
            xra a
            sta step
            sta t_place
@frame:
            call tunnel_wrap
            call tunnel_draw
            call beat
            call present
            lxi h, step
            inr m
            mov a, m
            cpi 45
            jnz @frame
            ret

tunnel_tables:
            ; кирпич: 0..3 -> символы трёх яркостей
            lxi d, t_chars
            lxi h, tones_far
            call tunnel_shade
            lxi h, tones_middle
            call tunnel_shade
            lxi h, tones_near
            call tunnel_shade

            ; четверть экрана считается, остальные три отражаются
            xra a
            sta t_row
tunnel_row:
            lda t_row               ; четыре указателя: вправо и влево
            adi 18
            call tunnel_line
            shld t_right_low
            dcx h
            dcx h
            shld t_left_low
            lda t_row
            mov b, a
            mvi a, 17
            sub b
            call tunnel_line
            shld t_right_high
            dcx h
            dcx h
            shld t_left_high
            xra a
            sta t_ring
            lda t_row
            add a
            add a
            adi 2
            mov c, a                ; y
            mvi b, 2                ; x, оба в половинах линии экрана
tunnel_cell:
            push b
            ; кольцо: сравнить (x * x + y * y) / 4 с границами
            mvi h, HIGH(squares)
            mov l, b
            mov e, m
            mov l, c
            mov a, m
            add e
            mov e, a
            inr h
            inr h
            mov a, m
            mov l, b
            adc m
            mov d, a
            lda t_ring
@ring:
            add a
            lxi h, ring_limits
            add l
            mov l, a
            jnc $+4
            inr h
            mov a, e
            sub m
            inx h
            mov a, d
            sbb m
            lxi h, t_ring
            jc @found
            inr m
            mov a, m
            jmp @ring
@found:
            mov a, m
            ; угол: 0..7 в четверти, по тангенсу
            push psw
            mov a, c
            cmp b
            jc @flat
            mov c, b                ; больше 45 градусов: поменять местами
            mov b, a
            mvi a, 7
            sta t_mirror + 1
            jmp @angle
@flat:
            xra a
            sta t_mirror + 1
@angle:
            ; C меньше, B больше: C * 64 против B * tan * 64
            push b
            mov b, c
            mvi c, 64
            call umul
            shld t_side
            pop b
            mvi d, 0
            mvi c, 13
            call tunnel_above
            mvi c, 27
            call tunnel_above
            mvi c, 43
            call tunnel_above
            mov a, d
t_mirror:   xri 0
            mov d, a
            pop psw
            ; адрес в развёртке: кольцо * 32 + угол
            mov l, a
            mvi h, 0
            dad h
            dad h
            dad h
            dad h
            dad h
            mov a, h
            adi HIGH(t_wrap)
            mov h, a
            mov a, d
            ora l
            mov l, a
            xchg
            lhld t_right_low
            mov m, e
            inx h
            mov m, d
            inx h
            shld t_right_low
            mov a, e
            xri 15
            mov e, a
            lhld t_left_low
            call tunnel_left
            shld t_left_low
            mov a, e
            xri 16
            mov e, a
            lhld t_right_high
            mov m, e
            inx h
            mov m, d
            inx h
            shld t_right_high
            mov a, e
            xri 15
            mov e, a
            lhld t_left_high
            call tunnel_left
            shld t_left_high
            pop b
            mov a, b
            adi 3
            mov b, a
            cpi 2 + 39 * 3
            jnz tunnel_cell
            lxi h, t_row
            inr m
            mov a, m
            cpi 18
            jnz tunnel_row
            ret

; D + 1, если t_side не меньше B * C
tunnel_above:
            push d
            call umul
            pop d
            lda t_side
            sub l
            lda t_side + 1
            sbb h
            rc
            inr d
            ret

; HL = адрес слова клетки в середине строки A
tunnel_line:
            mov b, a
            mvi c, row_len
            call umul
            lxi d, row_len / 2
            dad d
            dad h
            lxi d, t_cells
            dad d
            ret
tunnel_shade:
            push h
            lxi b, tunnel_brick
@dot:
            pop h
            push h
            ldax b
            inx b
            add l
            mov l, a
            jnc $+4
            inr h
            mov a, m
            stax d
            inr e
            mov a, e
            ani 3Fh
            jnz @dot
            pop h
            ret

tunnel_left:
            mov m, e
            inx h
            mov m, d
            dcx h
            dcx h
            dcx h
            ret

tunnel_brick:
            db 3, 3, 3, 0, 3, 3, 3, 0
            db 3, 2, 2, 0, 3, 2, 2, 0
            db 2, 2, 2, 0, 2, 2, 2, 0
            db 0, 0, 0, 0, 0, 0, 0, 0
            db 3, 0, 3, 3, 3, 0, 3, 3
            db 2, 0, 3, 2, 2, 0, 3, 2
            db 2, 0, 2, 2, 2, 0, 2, 2
            db 0, 0, 0, 0, 0, 0, 0, 0

; Развёртка: каждое кольцо берёт строку кирпича по глубине; чем глубже,
; тем сильнее закрутка.
tunnel_wrap:
            lda step                ; разгон
            rrc
            rrc
            rrc
            ani 1Fh
            adi 3
            lxi h, t_place
            add m
            mov m, a
            lda step
            add a
            add a
            mov l, a
            mvi h, HIGH(sin_tab)
            mov a, m
            sta t_twist             ; -63..63
            lxi d, t_wrap
            xra a
tunnel_ring:
            sta t_ring
            mvi b, 0                ; яркость
            cpi 5
            jc @tone
            mvi b, 64
            cpi 12
            jc @tone
            mvi b, 128
@tone:
            mov l, a
            mvi h, 0
            push d
            lxi d, ring_depths
            dad d
            pop d
            mov c, m                ; глубина
            ; угол: вращение + закрутка * глубина / 256 / 4
            push b
            push d
            mov a, c
            ora a
            rar
            mov c, a
            lda t_twist
            mov b, a
            call smul_high
            mov b, a
            lda step
            add b
            pop d
            pop b
            ani 7
            sta t_shift + 1
            lda t_place
            add c
            add a
            ani 38h                 ; строка кирпича * 8
            ora b
            mov c, a
            lda t_ring
            cpi 3
            jnc $+5
            mvi c, 18h              ; в самой глубине темно
            mvi b, 0
tunnel_dot:
            mov a, b
t_shift:    adi 0
            ani 7
            ora c
            mov l, a
            mvi h, HIGH(t_chars)
            mov h, m
            mov a, h
            stax d
            mov a, e
            adi 8
            mov e, a
            mov a, h
            stax d
            mov a, e
            adi 8
            mov e, a
            mov a, h
            stax d
            mov a, e
            adi 8
            mov e, a
            mov a, h
            stax d
            mov a, e
            sui 23
            mov e, a
            inr b
            mov a, b
            cpi 8
            jnz tunnel_dot
            mov a, e
            adi 24
            mov e, a
            jnc $+4
            inr d
            lda t_ring
            inr a
            cpi 32
            jnz tunnel_ring
            ret

tunnel_draw:
            lhld back
            xchg
            lxi h, 0
            dad sp
            shld saved_sp
            lxi h, t_cells
            sphl
            mvi b, tunnel_rows * 3
@part:
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            pop h / mov a, m / stax d / inx d
            dcr b
            jnz @part
            lhld saved_sp
            sphl
            ret
; -------------------------------------------------------------- мяч ---
;
; Привет демонстрации Boing Ball (Amiga, 1984). Пол: шахматная доска в
; перспективе. На d точек ниже горизонта сторона шашки равна d точкам,
; поэтому для каждой строки точек заранее построена полоса клеток, а сдвиг
; камеры вбок только меняет её начало. Полос две: с чётной точки и с
; нечётной. Движение вперёд меняет местами чёрные и белые шашки.

f_strips    equ scratch                 ; полосы, 6.5 Кбайт
f_starts  equ pool_2                  ; их адреса, по два слова на строку
b_mask      equ pool_3                  ; мяч: маска и четыре фазы по клеткам
ball_width  equ 24
ball_rows   equ 18
ball_cells  equ ball_width * ball_rows
floor_top   equ 17                      ; строка горизонта
floor_dots  equ 34

scene_ball:
            lxi h, text_ball
            call put_caption
            call floor_strips
            call ball_unpack
            xra a
            sta step
@frame:
            lxi h, 0
            mvi a, 26
            call fill_part
            mvi b, 24
            mvi c, 5
            call draw_stars
            call ball_place
            call draw_floor
            call draw_shadow
            call draw_ball
            lda step                ; удар об пол
            ani 0Fh
            jnz @air
            mvi b, 40
            call noise
@air:
            call beat
            call present
            lxi h, step
            inr m
            mov a, m
            cpi 116
            jnz @frame
            ret

; Полосы для всех строк пола.
floor_strips:
            lxi h, f_starts
            shld f_list
            lxi h, f_strips
            mvi c, 1                ; сторона шашки
@row:
            call @address
            mvi d, 0                ; цвет
            mov e, c                ; осталось точек до смены
            call @strip
            call @address
            mvi d, 0
            mov e, c
            call strip_dot
            call @strip
            inr c
            mov a, c
            cpi floor_dots + 1
            jnz @row
            ret

@address:
            xchg
            lhld f_list
            mov m, e
            inx h
            mov m, d
            inx h
            shld f_list
            xchg
            ret

; Полоса из 79 + C клеток.
@strip:
            mvi a, 79
            add c
            mov b, a
@cell:
            push b
            mvi b, 0
            mov a, c                ; биты верхней или нижней половины
            rar
            jnc @bottom
            mov a, d
            ani 01h
            mov b, a
            call strip_dot
            mov a, d
            ani 02h
            jmp @store
@bottom:
            mov a, d
            ani 10h
            mov b, a
            call strip_dot
            mov a, d
            ani 04h
@store:
            ora b
            mov m, a
            inx h
            call strip_dot
            pop b
            dcr b
            jnz @cell
            ret

strip_dot:
            dcr e
            rnz
            mov e, c
            mov a, d
            cma
            mov d, a
            ret

ball_unpack:
            lxi d, ball_art
            lxi h, b_mask
            lxi b, ball_cells / 2 * 5
@byte:
            ldax d
            rrc
            rrc
            rrc
            rrc
            call @cell
            ldax d
            call @cell
            inx d
            dcx b
            mov a, b
            ora c
            jnz @byte
            ret
@cell:
            ani 0Fh
            mov m, a
            ani 08h                 ; 8 -> 10h
            add m
            mov m, a
            inx h
            ret

; Где мяч и куда смотрит камера.
ball_place:
            lda step
            add a
            mov l, a
            mvi h, HIGH(sin_tab)
            mov b, m
            push h
            mvi c, 96
            call smul_high          ; -23..23
            adi row_len / 2 - ball_width / 2
            sta ball_x
            pop h
            mov a, m
            add a
            sta floor_side
            lda step                ; один прыжок за 16 кадров
            rlc
            rlc
            rlc
            ani 7Fh
            mov l, a
            mvi h, HIGH(sin_tab)
            mov b, m
            mvi c, 56
            call umul
            mvi a, 14
            sub h
            sta ball_y
            ret

draw_floor:
            lxi h, 0
            shld f_shift
            xra a
            sta f_row
            mvi a, floor_top * 2
            call row_addr
            mov b, h
            mov c, l
floor_row:
            push b
            call floor_line
            push h
            mvi b, 0
            jc $+5
            mvi b, 03h
            push b
            call floor_line
            pop b
            mov a, b
            jc $+5
            xri 14h
            sta f_invert_1 + 1
            sta f_invert_2 + 1
            sta f_invert_3 + 1
            sta f_invert_4 + 1
            sta f_invert_5 + 1
            sta f_invert_6 + 1
            ; чем дальше, тем темнее
            lda f_row
            cpi 7
            mvi c, 01h
            jc @tone
            mvi c, 07h
@tone:
            mov a, c
            sta f_tone_1 + 1
            sta f_tone_2 + 1
            sta f_tone_3 + 1
            sta f_tone_4 + 1
            sta f_tone_5 + 1
            sta f_tone_6 + 1
            pop d
            pop b
            mov a, c
            adi row_len
            sta floor_end + 1
            push h
            lxi h, 2
            dad sp
            shld saved_sp
            pop h
            xchg
            sphl                    ; SP: верхняя полоса
            xchg                    ; HL: нижняя
floor_cells:
            pop d
            mov a, e
            ora m
            inx h
f_invert_1: xri 0
f_tone_1:   ani 0
            stax b
            inx b
            mov a, d
            ora m
            inx h
f_invert_2: xri 0
f_tone_2:   ani 0
            stax b
            inx b
            pop d
            mov a, e
            ora m
            inx h
f_invert_3: xri 0
f_tone_3:   ani 0
            stax b
            inx b
            mov a, d
            ora m
            inx h
f_invert_4: xri 0
f_tone_4:   ani 0
            stax b
            inx b
            pop d
            mov a, e
            ora m
            inx h
f_invert_5: xri 0
f_tone_5:   ani 0
            stax b
            inx b
            mov a, d
            ora m
            inx h
f_invert_6: xri 0
f_tone_6:   ani 0
            stax b
            inx b
            mov a, c
floor_end:  cpi 0
            jnz floor_cells
            lhld saved_sp
            sphl
            lda f_row
            cpi floor_dots
            jnz floor_row
            ret

; HL = начало полосы для строки f_row, CF = 1: шашки меняются цветом.
; Переходит к следующей строке.
floor_line:
            ; сдвиг вбок растёт на floor_side * 2 / 256 точки за строку
            lda floor_side
            mov l, a
            mvi h, 0
            dad h
            xchg
            lhld f_shift
            dad d
            shld f_shift
            lda f_row
            mov e, a
            mvi d, 0
            inr a
            sta f_row
            add a
            mov c, a                ; период полосы
            mov a, h
            lxi h, floor_middle
            dad d
            add m
            cmp c
            jc $+4
            sub c
            mov c, a                ; первая точка
            lxi h, floor_depths
            dad d
            lda step
            mov b, a
            add a
            add b
            add a
            add a
            add m
            ani 20h
            sta f_colour
            mov l, e                ; адрес полосы: строка * 4 + чётность * 2
            mvi h, 0
            dad h
            dad h
            mov a, c
            ani 1
            add a
            add l
            mov l, a
            mvi a, HIGH(f_starts)
            add h
            mov h, a
            mov e, m
            inx h
            mov d, m
            mov a, c
            ora a
            rar
            mov l, a
            mvi h, 0
            dad d
            lda f_colour
            rlc
            rlc
            rlc                     ; бит 5 -> CF
            ret

; Тень: чем выше мяч, тем она меньше.
draw_shadow:
            lxi d, shadow_widths
            mvi a, 28
@row:
            push psw
            push d
            add a
            call row_addr
            pop d
            push d
            lda ball_x
            adi ball_width / 2 + 3  ; свет слева
            mov c, a
            mvi b, 0
            dad b
            lda ball_y
            mov c, a
            ldax d
            add c
            sui 14
            jm @skip
            jz @skip
            mov b, a                ; полуширина
            mov c, a
            mov a, l
            sub b
            mov l, a
            jnc $+4
            dcr h
            mov a, c
            add a
            mov b, a
            xra a
@cell:
            mov m, a
            inx h
            dcr b
            jnz @cell
@skip:
            pop d
            inx d
            pop psw
            inr a
            cpi 34
            jnz @row
            ret
shadow_widths: db 11, 15, 17, 17, 15, 11

draw_ball:
            lda step
            ani 4
            mvi a, 0
            jz $+5
            mvi a, 17h
            sta ball_invert + 1
            lxi b, b_mask + ball_cells
            lxi h, ball_cells
            lda step
            ani 3
@phase:
            jz @found
            dad b
            mov b, h
            mov c, l
            lxi h, ball_cells
            dcr a
            jmp @phase
@found:
            lda ball_y
            add a
            push b
            call row_addr
            lda ball_x
            mov e, a
            mvi d, 0
            dad d
            pop b
            xchg
            lxi h, b_mask
            mvi a, ball_rows
ball_row:
            push psw
            mov a, e
            adi ball_width
            sta ball_end + 1
ball_cell:
            mov a, m
            ora a
            jz ball_skip
            cma                     ; фон остаётся вокруг мяча
            ani 17h
            xchg
            ana m
            mov m, a
            xchg
            ldax b
ball_invert: xri 0
            ori 01h                 ; тёмные шашки
            ana m
            xchg
            ora m
            mov m, a
            xchg
ball_skip:
            inx b
            inx h
            inx d
            mov a, e
ball_end:   cpi 0
            jnz ball_cell
            push h
            lxi h, row_len - ball_width
            dad d
            xchg
            pop h
            pop psw
            dcr a
            jnz ball_row
            ret
; ------------------------------------------------------- лабиринт ---
;
; Трассировка лучей по карте 16x16. Полный круг: 512 углов, один столбец
; экрана = один угол, поэтому на 78 столбцах видно 55 градусов. Лучи
; пускаются через столбец; если соседние лучи попали в одну стену,
; столбец между ними получается усреднением.
;
; Стена рисуется целыми клетками. Столбец текстуры заранее переведён в
; символы: байт 2v = две одинаковые половинки, 2v + 1 = граница строк v и
; v + 1. Для каждой высоты стены построен список шагов по этому столбцу.

d_tex       equ scratch                 ; 3 текстуры x 3 яркости x 512 байт
d_steps     equ scratch + 1200h         ; шаги по текстуре для каждой высоты
d_info      equ pool_3                  ; по 8 байт на высоту
d_mini      equ pool_3 + 240h           ; план 8x8 клеток
d_monster   equ pool_3 + 300h           ; 3 картинки по 256 байт
d_height    equ pool_3 + 600h              ; высота стены по расстоянию
d_map       equ pool + 200h
d_columns   equ pool + 300h             ; высота, +80: u, +160: текстура
d_draw      equ pool_2                  ; развёрнутый цикл столбца
d_keys      equ pool_2 + 100h           ; номер стены для каждого столбца

view_rows   equ 28
horizon     equ view_rows               ; в точках
max_half    equ 64
wall_size   equ 90                      ; высота стены в точках на расстоянии 1
monsters_max equ 5

scene_maze:
            lxi h, text_level
            mvi b, 14
            call put_text
            lxi h, text_level_2
            mvi b, 18
            call put_text
            call present
            call maze_tables
            call maze_textures
            call maze_monsters
            mvi b, 30
            call hold
            call clear_both

            ; начало: клетка (1, 3), взгляд на восток
            lxi h, 0180h
            shld player_x
            lxi h, 0380h
            shld player_y
            xra a
            sta player_a
            sta recoil
            sta keys
            sta step
            sta script_left
            sta by_hand
            sta frags
            inr a
            sta walk_mode
            mvi a, 25
            sta ammo
            lxi h, maze_script
            shld script
            call maze_panel
@frame:
            call maze_step
            lda script_left
            cpi 0FFh
            jz @end
            call cast_all
            call maze_floor
            call draw_columns
            call draw_monsters
            call draw_gun
            call draw_plan
            call present
            lxi h, step
            inr m
            jmp @frame
@end:
            xra a
            sta walk_mode
            ret

; ------------------------------------------------ лабиринт: подготовка ---

maze_tables:
            ; высоты: по расстоянию / 4 до 4 клеток, дальше по расстоянию / 16
            lxi h, d_height
            lxi d, wall_size * 64 * 2
            call @heights
            lxi d, wall_size * 16 * 2
            call @heights

            ; карта
            lxi d, maze_map
            lxi h, d_map
@unpack:
            ldax d
            inx d
            mvi b, 4
@cell:
            rlc
            rlc
            mov c, a
            ani 3
            mov m, a
            mov a, c
            inr l
            dcr b
            jnz @cell
            mov a, l
            ora a
            jnz @unpack

            ; план: две клетки карты в ширину и две в высоту на символ
            lxi h, d_map
            lxi d, d_mini
@plan:
            mvi b, 0
            mov a, m
            ora a
            jz $+5
            mvi b, 01h
            inr l
            mov a, m
            ora a
            jz $+7
            mov a, b
            ori 02h
            mov b, a
            mov a, l
            adi 16
            mov l, a
            mov a, m
            ora a
            jz $+7
            mov a, b
            ori 04h
            mov b, a
            dcr l
            mov a, m
            ora a
            jz $+7
            mov a, b
            ori 10h
            mov b, a
            mov a, b
            stax d
            inx d
            mov a, l
            sui 14
            mov l, a
            ani 0Fh
            jnz @plan
            mov a, l
            adi 16
            mov l, a
            jnz @plan

            ; тело столбца: ldax d / add c / mov c, a / inx d / ldax b /
            ; mov m, a / dad sp
            lxi h, d_draw
            mvi c, view_rows
@copy:
            lxi d, column_piece
            mvi b, 7
@byte:
            ldax d
            mov m, a
            inx d
            inx h
            dcr b
            jnz @byte
            dcr c
            jnz @copy
            mvi m, 0C3h
            inx h
            mvi m, LOW(column_done)
            inx h
            mvi m, HIGH(column_done)

            ; для каждой половины высоты: смещение первой строки, адрес
            ; шагов, вход в развёрнутый цикл
            lxi h, d_steps
            shld steps_ptr
            lxi h, d_info + 8
            mvi a, 1
@half:
            sta half
            shld info_ptr
            ; число полных клеток и первая строка точек внутри стены
            mov b, a
            ani 0FEh
            cpi view_rows
            jc @short
            mvi a, view_rows
@short:
            sta cells               ; клеток
            mov c, a
            mvi a, view_rows
            sub c
            ora a
            rar
            mov c, a                ; первая полная строка экрана
            add a
            add b
            sui horizon
            sta skip_dots           ; точек стены выше неё
            mov a, b
            rar
            jnc $+4
            dcr c                   ; над ней строка с половинкой
            mov e, c
            mvi d, 0
            lxi h, 0
            mov a, c
            ora a
            jm @offset              ; высокая стена с нечётной половиной
            jz @offset
            lxi d, row_len
@rows:
            dad d
            dcr c
            jnz @rows
@offset:
            xchg
            lhld info_ptr
            mov m, e
            inx h
            mov m, d
            inx h
            xchg
            lhld steps_ptr
            xchg
            mov m, e
            inx h
            mov m, d
            inx h
            ; вход: d_draw + (view_rows - cells) * 7
            lda cells
            mov c, a
            mvi a, view_rows
            sub c
            mov c, a
            add a
            add a
            add a
            sub c
            mov m, a

            ; шаг по текстуре на точку: 16 * 256 / высота = 2048 / половина
            lda half
            add a
            mov e, a
            mvi d, 0
            lxi h, inverse
            dad d
            mov a, m
            inx h
            mov h, m
            mov l, a
            mvi b, 5
@shift:
            ora a
            mov a, h
            rar
            mov h, a
            mov a, l
            rar
            mov l, a
            dcr b
            jnz @shift
            xchg                    ; DE = шаг
            mov h, d
            mov l, e
            ora a
            mov a, h
            rar
            mov h, a
            mov a, l
            rar
            mov l, a                ; полшага: середина точки
            lda skip_dots
            ora a
            jz @from
@skip:
            dad d
            dcr a
            jnz @skip
@from:
            lda cells
            ora a
            jz @done
            mov b, a
            mvi c, 0                ; предыдущее место в столбце
@row:
            push b
            mov b, h                ; строка текстуры верхней половинки
            dad d
            mov a, h                ; нижней
            dad d
            sub b
            jz $+5
            mvi a, 1
            add b
            add b
            pop b
            push psw
            sub c
            push h
            lhld steps_ptr
            mov m, a
            inx h
            shld steps_ptr
            pop h
            pop psw
            mov c, a
            dcr b
            jnz @row
@done:
            lhld info_ptr
            lxi d, 8
            dad d
            lda half
            inr a
            cpi max_half + 1
            jnz @half
            ret

; 256 высот DE / (2 * i + 1)
@heights:
            mvi c, 1
            push h
@height:
            push b
            push d
            call divide
            pop d
            pop b
            pop h
            mov m, a
            inx h
            push h
            inr c
            inr c
            mov a, c
            cpi 1
            jnz @height
            ; знаменатель дошёл до 255: дальше пары одинаковых
            mvi c, 128
@half_height:
            push b
            push d
            call divide
            pop d
            pop b
            ora a
            rar                     ; DE / (2 * C) вместо DE / C
            pop h
            mov m, a
            inx h
            push h
            inr c
            jnz @half_height
            pop h
            ret

column_piece:
            ldax d
            add c
            mov c, a
            inx d
            ldax b
            mov m, a
            dad sp

; A = DE / C, не больше 200
divide:
            mov a, d
            cmp c
            mvi a, 200
            rnc
            mov a, d
            mov h, e
            mvi b, 8
@bit:
            dad h                   ; старший бит H в перенос
            ral
            jc @take
            cmp c
            jc @next
@take:
            sub c
            inr l
@next:
            dcr b
            jnz @bit
            mov a, l
            cpi 200
            rc
            mvi a, 200
            ret

; Текстуры: 2 бита на точку -> яркость 0..4 -> символ.
maze_textures:
            lxi h, d_tex
            lxi d, wall_art
            mvi b, 3
@texture:
            push b
            push d
            lxi b, tones_near
            call @variant
            pop d
            push d
            lxi b, tones_middle
            call @variant
            pop d
            lxi b, tones_far
            call @variant
            pop b
            dcr b
            jnz @texture
            ret
; Один вариант яркости BC текстуры DE по адресу HL.
@variant:
            mov a, c
            sta tone_base + 1
            mov a, b
            sta tone_base + 2
            mvi c, 16
tone_column:
            push b
            call unpack_column
            push d
            lxi d, texel
            mvi c, 16
tone_row:
            ldax d
            inx d
            push d
            push h
tone_base:  lxi h, 0
            mov e, a
            mvi d, 0
            dad d
            mov b, m                ; символ
            pop h
            pop d
            mov m, b                ; обе половинки из строки v
            inx h
            mov a, b
            ani 03h
            mov b, a
            ; нижняя половинка из строки v + 1
            ldax d
            push d
            push h
            lhld tone_base + 1
            mov e, a
            mvi d, 0
            dad d
            mov a, m
            pop h
            pop d
            ani 14h
            ora b
            mov m, a
            inx h
            dcr c
            jnz tone_row
            pop d
            pop b
            dcr c
            jnz tone_column
            ret

; Четыре байта с адреса DE -> 16 чисел 0..3 в texel.
unpack_column:
            push h
            lxi h, texel
            mvi c, 4
@byte:
            ldax d
            inx d
            mvi b, 4
@number:
            rlc
            rlc
            push psw
            ani 3
            mov m, a
            inx h
            pop psw
            dcr b
            jnz @number
            dcr c
            jnz @byte
            dcx h
            mov a, m
            inx h
            mov m, a                ; семнадцатая повторяет последнюю
            pop h
            ret

; Символы для точек 0..3 на трёх расстояниях
tones_near:   db 00h, 05h, 07h, 17h
tones_middle: db 00h, 01h, 05h, 07h
tones_far:    db 00h, 00h, 01h, 05h

maze_monsters:
            lxi h, d_monster
            lxi d, monster_art
@column:
            call unpack_column
            push d
            lxi d, texel
            mvi c, 16
@dot:
            ldax d
            inx d
            push d
            mov e, a
            mvi d, 0
            push h
            lxi h, monster_tones
            dad d
            mov a, m
            pop h
            pop d
            mov m, a
            inx h
            dcr c
            jnz @dot
            pop d
            mov a, h
            cpi HIGH(d_monster) + 3
            jnz @column

            ; расставить
            lxi h, monster_start
            lxi d, monsters
            mvi b, monsters_max * 4
@copy:
            mov a, m
            stax d
            inx h
            inx d
            dcr b
            jnz @copy
            ret

; бит 7: непрозрачно
monster_tones: db 0, 80h, 85h, 97h

; x, y (клетка, внутри неё середина), состояние: 0 жив, 1..5 взрывается,
; 80h убит; глубина кадра
monster_start:
            db 11, 7, 0, 0
            db 7, 12, 0, 0
            db 2, 12, 0, 0
            db 9, 9, 0, 0
            db 13, 9, 0, 0

; ------------------------------------------------------- движение ---

; Сценарий прогулки: поворот, скорость, сколько кадров. Поворот 80h:
; выстрел, 81h: конец.
maze_script:
            db 0, 160, 13
            db 8, 160, 8
            db 0, 160, 3
            db -8 & 0FFh, 160, 8
            db 0, 0, 2
            db 80h
            db 0, 0, 3
            db 0, 160, 5
            db 8, 160, 8
            db 0, 160, 6
            db 8, 160, 8
            db 0, 0, 2
            db 80h
            db 0, 0, 3
            db 0, 160, 12
            db 80h
            db 0, 0, 3
            db 0, 160, 4
            db 8, 160, 16
            db 0, 0, 2
            db 80h
            db 0, 0, 3
            db 0, 160, 8
            db 2, 0, 1
            db 0, 0, 1
            db 80h
            db 0, 0, 7
            db 81h

maze_step:
            lda keys
            mov b, a
            xra a
            sta keys
            mov a, b
            ora a
            jnz @take
            lda by_hand
            ora a
            jz @demo
            dcr a                   ; рук не видно: досмотреть и закончить
            sta by_hand
            jz @stop
            xra a
            sta script_turn
            sta script_speed
            jmp @move
@take:
            mvi a, 80
            sta by_hand
            xra a
            sta script_turn
            sta script_speed
            mov a, b
            ani 10h
            jz $+8
            mvi a, -6 & 0FFh
            sta script_turn
            mov a, b
            ani 40h
            jz $+8
            mvi a, 6
            sta script_turn
            mov a, b
            ani 20h
            jz $+8
            mvi a, 150
            sta script_speed
            mov a, b
            ani 80h
            jz $+8
            mvi a, 1
            sta script_speed        ; 1: назад
            mov a, b
            ani 1
            cnz shoot
            jmp @move
@demo:
            lxi h, script_left
            mov a, m
            ora a
            jz @next
            dcr m
            jmp @move
@next:
            lhld script
            mov a, m
            cpi 81h
            jz @stop
            inx h
            cpi 80h
            jnz @walk
            shld script
            call shoot
            jmp @next
@walk:
            sta script_turn
            mov a, m
            inx h
            sta script_speed
            mov a, m
            inx h
            dcr a
            sta script_left
            shld script
@move:
            lxi h, recoil
            mov a, m
            ora a
            jz $+4
            dcr m
            lxi h, player_a
            lda script_turn
            add m
            mov m, a
            lda script_speed
            ora a
            rz
            ; шаги
            lda step
            ani 3
            mvi a, 90
            cz blip
            lda player_a
            adi 64
            lxi h, player_x
            call @axis
            lda player_a
            lxi h, player_y
; Сдвиг координаты [HL] на sin(A) * скорость, если там не стена.
@axis:
            push h
            mov l, a
            mvi h, HIGH(sin_tab)
            mov b, m
            lda script_speed
            cpi 1
            jnz @forward
            mov a, b
            cma
            inr a
            mov b, a
            mvi a, 110
@forward:
            mov c, a
            call smul_high
            add a
            pop h
            rz
            mov e, a
            mvi d, 0
            mvi a, 60h              ; запас до стены
            jp @plus
            dcr d
            mvi a, -60h & 0FFh
@plus:
            mov c, a
            mov b, d
            push h
            mov a, m
            inx h
            mov h, m
            mov l, a
            dad d
            shld next_place
            dad b                   ; H = клетка с запасом
            mov b, h
            pop h
            ; вторая координата
            mov a, l
            cpi LOW(player_x)
            jnz @is_y
            lda player_y + 1
            rlc
            rlc
            rlc
            rlc
            ora b
            jmp @look
@is_y:
            mov a, b
            rlc
            rlc
            rlc
            rlc
            mov b, a
            lda player_x + 1
            ora b
@look:
            mov c, a
            mvi b, HIGH(d_map)
            ldax b
            ora a
            rnz
            xchg
            lhld next_place
            xchg
            mov m, e
            inx h
            mov m, d
            ret
@stop:
            mvi a, 0FFh
            sta script_left
            ret

; Выстрел: гибнет ближайший монстр под прицелом (его нашёл
; draw_monsters в прошлом кадре).
shoot:
            lda recoil
            ora a
            rnz
            lda ammo
            ora a
            rz
            dcr a
            sta ammo
            mvi a, 3
            sta recoil
            mvi b, 90
            call noise
            lhld target
            mov a, h
            ora a
            jz maze_numbers
            mvi m, 1
            lxi h, 0
            shld target
            lxi h, frags
            inr m
            jmp maze_numbers

; Клавиши внутри лабиринта: стрелки и пробел управляют, прочие выходят.
; Вызывается из wait_vblank.
walk_keys:
            mvi a, 82h              ; все ряды, кроме 1 (стрелки) и 7 (пробел)
            sta kbd_cols
            lda kbd_rows
            cpi 0FFh
            jnz exit
            mvi a, 7Fh
            sta kbd_cols
            lda kbd_rows
            cma
            ani 7Fh
            jnz exit
            lda kbd_rows
            ral
            mvi a, 0
            cmc
            ral                     ; бит 0: пробел
            push b
            mov b, a
            mvi a, 0FDh
            sta kbd_cols
            lda kbd_rows
            cma
            ora b
            sta keys
            pop b
            ani 0Eh
            jnz exit
            xra a
            ret

; ------------------------------------------------------------ лучи ---

cast_all:
            ; угол левого столбца
            lhld player_a
            mvi h, 0
            dad h
            lxi d, -39 & 0FFFFh
            dad d
            shld left_angle
            xra a
            call cast
            mvi a, 4
@four:
            push psw
            call cast
            pop psw
            push psw
            mov c, a
            sui 4
            mov b, a
            call same_wall
            jz @even_wall
            push b
            call middle             ; середина четвёрки
            pop b
            push b
            dcr c
            dcr c
            call middle
            pop b
            inr b
            inr b
            call middle
@next_four:
            pop psw
            adi 4
            cpi row_len
            jc @four
            mvi a, row_len - 1
            jmp cast
@even_wall:
            ; одна стена на все четыре столбца: три промежуточных сразу
            mvi h, HIGH(d_columns)
            mov l, b
            mov d, m                ; высоты
            mov l, c
            mov a, m
            add d
            rar
            mov e, a
            add m
            rar
            dcr l
            mov m, a
            dcr l
            mov m, e
            mov a, e
            add d
            rar
            dcr l
            mov m, a
            mov a, b
            adi 160
            mov l, a                ; текстура
            mov a, m
            inr l
            mov m, a
            inr l
            mov m, a
            inr l
            mov m, a
            mov a, b
            adi 80
            mov l, a                ; u: четверть разности со знаком
            mov d, m
            adi 4
            mov l, a
            mov a, m
            sub d
            mov c, a
            ral
            mov a, c
            rar
            mov c, a                ; половина
            ral
            mov a, c
            rar
            mov e, a                ; четверть
            dcr l
            dcr l
            mov a, d
            add c
            mov m, a
            inr l
            add e
            mov m, a
            dcr l
            dcr l
            mov a, d
            add e
            mov m, a
            jmp @next_four

; Z = 1, если лучи столбцов B и C попали в одну стену.
same_wall:
            mvi h, HIGH(d_keys)
            mov l, b
            mov a, m
            mov l, c
            cmp m
            rnz
            mvi h, HIGH(d_columns)
            mov a, b
            adi 160
            mov l, a
            mov d, m
            mov a, c
            adi 160
            mov l, a
            mov a, m
            cmp d
            ret

; Столбец посередине между B и C: если лучи по краям попали в одну
; стену, то высота и u усредняются, иначе нужен свой луч.
middle:
            call same_wall
            jnz @other
            mov a, b
            add c
            rar
            mov e, a                ; столбец
            adi 160
            mov l, a
            mov m, d
            mov l, b
            mov a, m
            mov l, c
            add m
            rar
            mov l, e
            mov m, a
            mov a, b
            adi 80
            mov l, a
            mov d, m
            mov a, c
            adi 80
            mov l, a
            mov a, m
            sub d                   ; разность u со знаком, пополам
            mov c, a
            ral
            mov a, c
            rar
            add d
            mov d, a
            mov a, e
            adi 80
            mov l, a
            mov m, d
            mvi h, HIGH(d_keys)
            mov l, b
            mov a, m
            mov l, e
            mov m, a
            ret
@other:
            mov a, b
            add c
            rar

; Пускает луч через столбец A.
cast:
            sta column
            mov e, a
            mvi d, 0
            lhld left_angle
            dad d
            mov a, l
            ani 7Fh
            mov c, a                ; угол внутри четверти
            mov b, a
            mvi a, 128
            sub c
            mov c, a
            mov a, l
            ral                     ; четверть: H бит 0 и L бит 7
            mov a, h
            ral
            ani 3
            mov h, a
            rar
            jnc @even
            mov a, b                ; в нечётных четвертях синус и косинус
            mov b, c                ; меняются местами
            mov c, a
@even:
            ; B: угол для secant по x и для |sin|, C: по y и для |cos|
            mov a, h
            ora a
            jz @right
            cpi 3
            jz @right
            mvi a, -1 & 0FFh
            jmp @step_x
@right:
            mvi a, 1
@step_x:
            sta cast_step_x + 1
            sta sign_x
            mov a, h
            cpi 2
            mvi a, 16
            jc @step_y
            mvi a, -16 & 0FFh
@step_y:
            sta cast_step_y + 1
            sta sign_y

            push b
            lxi h, sine_quarter
            mov e, b
            mvi d, 0
            dad d
            mov a, m
            sta ray_sin
            lxi h, sine_quarter
            mov e, c
            dad d
            mov a, m
            sta ray_cos
            ; путь до первой линии y
            lxi h, secant
            dad d
            dad d
            mov e, m
            inx h
            mov d, m
            mov a, e
            sta cast_dy + 1
            mov a, d
            sta cast_dy_high + 1
            lda sign_y
            ral
            lda player_y
            jc $+4
            cma
            call fraction
            pop b
            push h
            lxi h, secant
            mov e, b
            mvi d, 0
            dad d
            dad d
            mov e, m
            inx h
            mov d, m
            mov a, e
            sta cast_dx + 1
            mov a, d
            sta cast_dx_high + 1
            lda sign_x
            ral
            lda player_x
            jc $+4
            cma
            call fraction
            pop d                   ; HL = путь по x, DE = по y

            lda player_y + 1
            rlc
            rlc
            rlc
            rlc
            mov c, a
            lda player_x + 1
            ora c
            mov c, a
            mvi b, HIGH(d_map)

cast_loop:
            mov a, l
            sub e
            mov a, h
            sbb d
            jnc cast_step_y0
            mov a, c
cast_step_x: adi 0
            mov c, a
            ldax b
            ora a
            jnz cast_hit_x
            mov a, l
cast_dx:    adi 0
            mov l, a
            mov a, h
cast_dx_high: aci 0
            mov h, a
            jmp cast_loop
cast_step_y0:
            mov a, c
cast_step_y: adi 0
            mov c, a
            ldax b
            ora a
            jnz cast_hit_y
            mov a, e
cast_dy:    adi 0
            mov e, a
            mov a, d
cast_dy_high: aci 0
            mov d, a
            jmp cast_loop

; Стена вдоль оси y: u = y + путь * sin
cast_hit_x:
            mov b, a
            mov a, c
            ani 0Fh
            mov c, a
            push h
            lxi h, wall_key
            mov m, c
            inx h
            mov m, b
            lda sign_x
            sta ray_mirror          ; чтобы надписи не были зеркальными
            lda sign_y
            sta ray_sign
            lda player_y
            sta ray_from
            lda ray_sin
            mvi c, 0
            jmp cast_common
; Стена вдоль оси x: u = x + путь * cos, на ступень темнее
cast_hit_y:
            mov b, a
            mov a, c
            ani 0F0h
            mov c, a
            xchg
            push h
            mov a, b
            ori 80h
            mov b, a
            lxi h, wall_key
            mov m, c
            inx h
            mov m, b
            lda sign_y
            cma
            sta ray_mirror
            lda sign_x
            sta ray_sign
            lda player_x
            sta ray_from
            lda ray_cos
cast_common:
            pop h
            push h
            mov c, a
            mov b, l
            mov a, h
            push psw
            call umul
            pop psw
            push h
            mov b, a
            call umul
            pop d
            mov a, l
            add d
            mov b, a                ; дробная часть пути * sin
            lda ray_sign
            ral
            mov a, b
            jnc $+5
            cma
            inr a
            mov b, a
            lda ray_from
            add b
            mov b, a                ; u
            lda ray_mirror
            ral
            mov a, b
            jnc $+4
            cma
            mov b, a

            lda column
            adi 80
            mov l, a
            mvi h, HIGH(d_columns)
            mov m, b
            adi 80
            mov l, a
            lda wall_key + 1
            mov m, a
            lxi h, wall_key
            mov b, m
            lxi h, d_keys
            lda column
            mov l, a
            mov m, b

            pop h                   ; расстояние
            call height_at
            mov b, a
            lda column              ; поправка к краям
            sui 39
            jnc $+5
            cma
            inr a
            mov e, a
            mvi d, 0
            lxi h, fish_eye
            dad d
            mov a, m
            cpi 3
            jc @flat                ; у середины экрана поправка меньше точки
            mov c, a
            push b
            call umul
            pop b
            mov a, h
            add b
            mov b, a
@flat:
            lda column
            mov l, a
            mvi h, HIGH(d_columns)
            mov m, b
            ret

; A = высота стены на расстоянии HL (8.8)
height_at:
            mov a, h
            cpi 4
            mvi d, HIGH(d_height)
            jnc @far
            dad h
            dad h
            jmp @near
@far:
            cpi 16
            mvi a, 5
            rnc
            inr d
@near:
            dad h
            dad h
            dad h
            dad h
            mov e, h
            ldax d
            ret

; HL = A * DE / 256
fraction:
            push d
            mov b, a
            mov c, e
            call umul
            pop d
            mov a, d
            dcr a
            jz @one
            push h
            mov c, d
            call umul
            pop d
            mov e, d
            mvi d, 0
            dad d
            ret
@one:
            mov a, h                ; обычно старший байт пути равен 1
            add b
            mov l, a
            mvi h, 0
            rnc
            inr h
            ret

; ---------------------------------------------------------- столбцы ---

; Потолок пустой, пол светлеет к зрителю.
maze_floor:
            lxi h, 0
            dad sp
            shld saved_sp
            lhld back
            lxi d, view_rows * row_len
            dad d
            sphl
            lxi d, floor_tones
            mvi c, view_rows
@row:
            ldax d
            inx d
            mov h, a
            mov l, a
            push h / push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h
            dcr c
            jnz @row
            lhld saved_sp
            sphl
            ret
; Снизу вверх
floor_tones:
            db 05h, 05h, 05h, 05h, 01h, 05h, 01h, 01h, 01h, 01h, 00h, 01h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h

draw_columns:
            lxi h, 0
            dad sp
            shld saved_sp
            lhld back
            shld column_base + 1
            lxi h, row_len
            sphl
            xra a
            sta column
column_next:
            mov l, a
            mvi h, HIGH(d_columns)
            mov b, m                ; высота
            adi 80
            mov l, a
            mov c, m                ; u
            adi 80
            mov l, a
            mov e, m                ; текстура, бит 7: тёмная сторона
            ; яркость по высоте
            mvi d, 0
            mov a, b
            cpi 36
            jnc @near
            inr d
            cpi 16
            jnc @near
            inr d
@near:
            mov a, e
            ral
            jnc @bright
            mov a, d
            cpi 2
            jz @bright
            inr d
@bright:
            ; страница: d_tex + ((текстура - 1) * 3 + яркость) * 2 + u / 128
            mov a, e
            ani 3
            dcr a
            mov e, a
            add a
            add e
            add d
            mov e, a
            mov a, c
            add a                   ; старший бит u в перенос
            mov c, a
            mov a, e
            ral
            adi HIGH(d_tex)
            mov e, a
            mov a, c
            ani 0E0h
            mov c, a                ; столбец: 32 байта
            mov a, b
            mov b, e
            ora a
            rar                     ; половина высоты
            jnz $+4
            inr a
            cpi max_half
            jc $+5
            mvi a, max_half
            mov l, a
            sta half
            mvi h, 0
            dad h
            dad h
            dad h
            mov a, h
            adi HIGH(d_info)
            mov h, a
            mov e, m
            inx h
            mov d, m
            inx h
            mov a, m
            sta column_steps + 1
            inx h
            mov a, m
            sta column_steps + 2
            inx h
            mov a, m
            sta column_jump + 1
column_base: lxi h, 0
            dad d
            lda half
            rar
            jnc column_steps
            cpi view_rows / 2
            jnc column_steps        ; верх стены за экраном
            ; половинка клетки сверху
            ldax b
            ani 14h
            mov d, a
            mov a, m
            ani 03h
            ora d
            mov m, a
            dad sp
column_steps: lxi d, 0
column_jump: jmp d_draw
column_done:
            lda half
            rar
            jnc @no_edge
            cpi view_rows / 2
            jnc @no_edge            ; низ стены за экраном
            ; половинка снизу
            mov a, c
            ani 0E0h
            ori 30
            mov c, a
            ldax b
            ani 03h
            mov d, a
            mov a, m
            ani 14h
            ora d
            mov m, a
@no_edge:
            lhld column_base + 1
            inx h
            shld column_base + 1
            lda column
            inr a
            sta column
            cpi row_len
            jnz column_next
            lhld saved_sp
            sphl
            ret

; ---------------------------------------------------------- монстры ---

; Синус и косинус угла игрока, 0..255 и знак отдельно.
aim:
            lda player_a
            lxi h, aim_sin
            call @one
            lda player_a
            adi 64
            lxi h, aim_cos
@one:
            mov c, a
            ani 80h
            inx h
            mov m, a                ; знак
            dcx h
            mov a, c
            add a
            jp @rising              ; бит 6: вторая половина полуволны
            ani 7Fh
            mov c, a
            mvi a, 128
            sub c
@rising:
            ani 0FEh
            mov e, a
            mvi d, 0
            push h
            lxi h, sine_quarter
            dad d
            mov a, m
            pop h
            mov m, a
            ret

; HL = HL * [DE] / 256, оба со знаком: модуль и знак по адресу DE
turn_part:
            ldax d
            mov c, a
            inx d
            ldax d
            xra h
            push psw
            mov a, h
            ora a
            cm negate
            push h
            mov b, l
            call umul
            pop d
            push h
            mov b, d
            call umul
            pop d
            mov e, d
            mvi d, 0
            dad d
            pop psw
            rp
            jmp negate

; Сначала для каждого монстра считаются размер и столбец, потом они
; рисуются от дальних к ближним.
draw_monsters:
            call aim
            lxi h, 0
            shld target
            lxi h, monsters
            lxi d, seen
            mvi b, monsters_max
@place:
            push b
            push d
            push h
            call place_monster      ; A = высота стены на его расстоянии, C = столбец
            pop h
            pop d
            stax d
            inx d
            mov a, c
            stax d
            inx d
            lxi b, 4
            dad b
            pop b
            dcr b
            jnz @place
@draw:
            lxi h, seen
            lxi b, monsters_max * 256 + 255
            mvi d, 0
@find:
            mov a, m
            ora a
            jz @skip
            cmp c
            jnc @skip
            mov c, a
            mov d, b                ; номер с конца
@skip:
            inx h
            inx h
            dcr b
            jnz @find
            mov a, d
            ora a
            rz
            mvi a, monsters_max
            sub d
            add a
            mov e, a
            mvi d, 0
            lxi h, seen
            dad d
            mov c, m
            mvi m, 0
            inx h
            mov b, m
            xchg
            dad h
            lxi d, monsters + 2
            dad d
            call draw_monster
            jmp @draw

; Монстр HL. A = 0, если его не видно.
place_monster:
            mov c, m
            inx h
            mov b, m
            inx h
            mov a, m
            ora a
            jp @alive
            xra a
            ret
@alive:
            push b
            mov h, c
            mvi l, 80h
            xchg
            lhld player_x
            call @minus
            shld rel_x
            pop b
            mov h, b
            mvi l, 80h
            xchg
            lhld player_y
            call @minus
            shld rel_y
            ; глубина
            lxi d, aim_sin
            call turn_part
            push h
            lhld rel_x
            lxi d, aim_cos
            call turn_part
            pop d
            dad d
            mov a, h
            ora a
            jm @hidden
            jnz @far_enough
            mov a, l
            cpi 90h
            jc @hidden
@far_enough:
            cpi 12
            jnc @hidden
            call height_at
            sta seen_height
            ; в сторону
            lhld rel_x
            lxi d, aim_sin
            call turn_part
            call negate
            push h
            lhld rel_y
            lxi d, aim_cos
            call turn_part
            pop d
            dad d
            push h
            mov a, h
            ora a
            cm negate
            push h
            lda seen_height
            mov b, a
            mvi c, 213              ; ширина экрана: 75 столбцов на клетку
            call umul
            mov c, h
            pop h
            push h
            mov b, h
            call umul
            pop d
            mov a, h
            ora a
            mov a, l
            pop h
            jnz @hidden
            push h
            push psw
            mov b, e
            call umul
            pop psw
            add h
            pop h
            jc @hidden
            cpi 60
            jnc @hidden
            mov c, a
            mov a, h
            ora a
            mov a, c
            jp @right_side
            cma
            inr a
@right_side:
            adi 39
            mov c, a
            lda seen_height
            ret
@hidden:
            xra a
            ret
; HL = DE - HL
@minus:
            mov a, e
            sub l
            mov l, a
            mov a, d
            sbb h
            mov h, a
            ret

; HL = состояние монстра, C = высота стены на том же расстоянии, B =
; столбец его середины.
draw_monster:
            mov a, c
            sta seen_height
            mov a, b
            sta seen_column
            shld seen_state
            mov a, m
            ora a
            mvi c, HIGH(d_monster) + 2
            jz @alive
            inr m                   ; взрыв длится пять кадров
            cpi 5
            jc @picture
            mvi m, 80h
            ret
@alive:
            lda step
            rrc
            rrc
            add l                   ; у соседей рты открываются вразнобой
            rrc
            rrc
            ani 1
            adi HIGH(d_monster)
            mov c, a
@picture:
            mov a, c
            sta sprite_page
            lda seen_height
            mov b, a
            mvi c, 170
            call umul
            mov a, h
            cpi 56
            jc $+5
            mvi a, 55
            cpi 4
            rc
            sta sprite_size
            mov b, a
            mvi c, 170
            call umul
            mov a, h
            ora a
            rz
            sta sprite_width
            call step_of
            shld sprite_du
            lda sprite_size
            call step_of
            shld sprite_dv
            ; первая строка: парит, покачиваясь
            lda step
            rrc
            ani 1
            mov b, a
            lda sprite_size
            rrc
            rrc
            ani 3Fh
            mov c, a
            mvi a, view_rows / 2
            sub c
            add b
            add a
            call row_addr
            shld sprite_row
            lda sprite_width
            ora a
            rar
            mov b, a
            lda seen_column
            sub b
            sta sprite_x
            ; под прицелом?
            lda seen_column
            sui 39
            jnc $+5
            cma
            inr a
            cmp b
            jnc @aside
            lda d_columns + 39
            mov b, a
            lda seen_height
            cmp b
            jc @aside
            lhld seen_state
            mov a, m
            ora a
            jnz @aside
            shld target
@aside:
            lda sprite_size
            ora a
            rar
            sta sprite_cells
            lxi h, 0
            shld sprite_u
sprite_column:
            lda sprite_x
            cpi row_len
            jnc sprite_next
            mov l, a
            mvi h, HIGH(d_columns)
            lda seen_height
            cmp m
            jc sprite_next          ; за стеной
            lda sprite_u + 1
            rlc
            rlc
            rlc
            rlc
            sta sprite_top + 1
            sta sprite_low + 1
            lda sprite_cells
            sta sprite_count + 1
            lda sprite_page
            mov d, a
            mov c, l
            mvi b, 0
            lxi h, 0
            dad sp
            shld saved_sp
            lhld sprite_row
            dad b
            mov b, h
            mov c, l
            lhld sprite_dv
            sphl
            lxi h, 0
sprite_loop:
            mov a, h
sprite_top: adi 0
            mov e, a
            ldax d
            ora a
            jp @low
            ani 03h
            sta @upper + 1
            ldax b
            ani 14h
@upper:     ori 0
            stax b
@low:
            dad sp
            mov a, h
sprite_low: adi 0
            mov e, a
            ldax d
            ora a
            jp @down
            ani 14h
            sta @lower + 1
            ldax b
            ani 03h
@lower:     ori 0
            stax b
@down:
            dad sp
            mov a, c
            adi row_len
            mov c, a
            jnc $+4
            inr b
sprite_count: mvi a, 0
            dcr a
            sta sprite_count + 1
            jnz sprite_loop
            lhld saved_sp
            sphl
sprite_next:
            lhld sprite_du
            xchg
            lhld sprite_u
            dad d
            shld sprite_u
            lxi h, sprite_x
            inr m
            lxi h, sprite_width
            dcr m
            jnz sprite_column
            ret

; HL = 4096 / A: шаг по картинке в 16 точек
step_of:
            add a
            mov e, a
            mvi d, 0
            lxi h, inverse
            dad d
            mov a, m
            inx h
            mov h, m
            mov l, a
            mvi e, 4
@shift:
            ora a
            mov a, h
            rar
            mov h, a
            mov a, l
            rar
            mov l, a
            dcr e
            jnz @shift
            ret

; ------------------------------------------------- ружьё и панель ---

draw_gun:
            lda recoil
            mov c, a
            lda script_speed
            ora a
            jz @still
            lda step                ; на ходу покачивается
            rrc
            ani 1
            ora c
            mov c, a
@still:
            mov a, c
            ora a
            mvi c, 0
            jz $+4
            inr c
            mvi a, 20
            add c
            add a
            push b
            call row_addr
            lxi d, 32
            dad d
            lxi d, gun_art
            pop b
            mvi a, 8
            sub c
            call draw_picture_part
            lda recoil
            cpi 2
            rc
            mvi a, 17 * 2
            call row_addr
            lxi d, 34
            dad d
            lxi d, flash_art
; Картинка DE (строк, столбцов, символы; 0FFh прозрачно) по адресу HL
draw_picture:
            ldax d
; То же, но только A строк
draw_picture_part:
            mov b, a
            inx d
            ldax d
            sta picture_width
            inx d
@row:
            push h
            lda picture_width
            mov c, a
@cell:
            ldax d
            inx d
            cpi 0FFh
            jz $+4
            mov m, a
            inx h
            dcr c
            jnz @cell
            pop h
            push d
            lxi d, row_len
            dad d
            pop d
            dcr b
            jnz @row
            ret

; Телевизор показывает не все 78 колонок, на одном видны только 8-73.
; Панель и план стоят в 9-69, а стены могут уходить за край.
plan_column equ 62
face_column equ 36
; План и мигающая точка игрока на нём.
draw_plan:
            lda player_y + 1        ; обновить только три строки вокруг точки
            rrc
            ani 7
            jz $+4
            dcr a
            cpi 5
            jc $+5
            mvi a, 5
            mov b, a
            add a
            adi view_rows * 2
            push b
            call row_addr
            lxi d, plan_column
            dad d
            pop b
            mov a, b
            add a
            add a
            add a
            adi LOW(d_mini)
            mov e, a
            mvi d, HIGH(d_mini)
            mvi c, 3
@row:
            mvi b, 8
@cell:
            ldax d
            mov m, a
            inx d
            inx h
            dcr b
            jnz @cell
            push d
            lxi d, row_len - 8
            dad d
            pop d
            dcr c
            jnz @row
            lda step
            ani 1
            rz
            lda player_y + 1
            adi view_rows * 2
            mov c, a
            call row_addr
            lda player_x + 1
            mov b, a
            ora a
            rar
            adi plan_column
            mov e, a
            mvi d, 0
            dad d
            mov a, c
            ani 1
            add a
            mov c, a
            mov a, b
            ani 1
            add c
            mov e, a
            push h
            lxi h, dot_masks
            dad d
            mov a, m
            pop h
            ora m
            mov m, a
            ret
dot_masks:  db 01h, 02h, 10h, 04h

; Неподвижная часть панели, сразу в обоих буферах.
maze_panel:
            lxi h, buf_a + view_rows * row_len
            call @half
            lxi h, buf_b + view_rows * row_len
            call @half
            lxi h, text_health
            mvi b, 30
            call put_text
            lxi h, text_hundred
            mvi b, 32
            call put_text
            lxi h, text_ammo
            mvi b, 30
            call put_text
            lxi h, text_frags
            mvi b, 30
            call put_text
            lxi h, text_keys
            mvi b, 34
            call put_text
            jmp maze_numbers
@half:
            push h
            mvi b, row_len
@line:
            mvi m, 03h
            inx h
            dcr b
            jnz @line
            pop h
            lxi d, row_len + face_column
            dad d
            push h
            lxi d, face_art
            call draw_picture
            pop h
            lxi d, plan_column - face_column - row_len
            dad d
            lxi d, d_mini - 2       ; план: 8 x 8 клеток
            mvi a, 8
            sta d_mini - 1
            jmp draw_picture_part

maze_numbers:
            lda ammo
            lxi h, number_text
            mvi m, 23
            call @number
            lda frags
            lxi h, number_text
            mvi m, 52
@number:
            inx h
            mvi b, '0' - 1
@tens:
            inr b
            sui 10
            jnc @tens
            adi 10 + '0'
            mov m, b
            inx h
            mov m, a
            lxi h, number_text
            mvi b, 32
            jmp put_text
; ------------------------------------------------------------- титры ---
;
; Текст лежит на плоскости, уходящей вдаль. Для каждой строки точек экрана
; заранее посчитано, какой столбец текста попадает в каждую её точку.
; Каждая из восьми видимых строк текста хранится столбцами в своей
; странице, бит столбца = строка буквы.

c_columns   equ scratch                 ; номера столбцов текста
c_rows      equ pool                    ; на строку: удаление, начало, конец
c_lines     equ pool_3                  ; 8 страниц
c_first     equ 30                      ; строки точек на экране
c_last      equ 71
c_horizon   equ 14
c_width     equ 96                      ; ширина текста: 16 букв по 6 точек
c_pitch     equ 11                      ; высота строки текста с промежутком

scene_crawl:
            call crawl_tables
            lxi h, c_lines
            lxi b, 800h
            call zero
            lxi h, crawl_text
            shld crawl_ptr
            xra a
            sta crawl_line
            sta crawl_shift
            sta step
            mvi a, 9
            sta crawl_tail          ; строк пустоты после конца
@frame:
            lxi h, crawl_shift
            mov a, m
            adi 2
            mov m, a
            sui c_pitch
            jc @same
            mov m, a
            call crawl_next
            lxi h, crawl_tail
            mov a, m
            ora a
            rz
@same:
            lxi h, 0
            call fill_back
            mvi b, 100              ; звёзды только над текстом
            mvi c, 4
            call draw_stars
            call crawl_draw
            call present
            jmp @frame

; Следующая строка текста в страницу crawl_line.
crawl_next:
            lda crawl_line
            inr a
            ani 7
            sta crawl_line
            adi HIGH(c_lines)
            mov h, a
            mvi l, 0
            push h
            lxi b, 256
            call zero
            pop d
            lhld crawl_ptr
            mov a, m
            cpi 0FFh
            jnz @text
            lxi h, crawl_tail
            dcr m
            ret
@text:
            inx h
            ; отступ в буквах
            mov c, a
            add a
            add c
            add a
            mov e, a
@char:
            mov a, m
            inx h
            ora a
            jz @end
            cpi ' '
            jz @space
            push h
            lxi h, glyph_codes
            mvi b, 0
@search:
            cmp m
            jz @found
            inx h
            inr b
            jmp @search
@found:
            mov a, b
            add a
            add a
            add b
            mov c, a
            mvi b, 0
            mov a, b
            ral
            mov b, a
            lxi h, glyph_columns
            dad b
            mvi c, 5
@column:
            mov a, m
            stax d
            inx h
            inr e
            dcr c
            jnz @column
            inr e
            pop h
            jmp @char
@space:
            mov a, e
            adi 6
            mov e, a
            jmp @char
@end:
            shld crawl_ptr
            mvi a, 60
            jmp blip

crawl_tables:
            lxi h, c_columns
            shld c_free
            lxi h, c_rows
            mvi a, c_first
@row:
            sta c_row
            push h
            ; удаление: 1700 / (y - горизонт), снизу 0
            sui c_horizon
            mov c, a
            lxi d, 1700
            push b
            call divide
            pop b
            sui 1700 / (c_last - c_horizon)
            pop h
            mov m, a
            inx h
            ; полуширина в клетках = (y - горизонт) * 2 / 3
            push h
            mov b, c
            push b
            mvi c, 175
            call umul
            mov a, h
            pop b
            mov b, a
            pop h
            mvi a, row_len / 2
            sub b
            mov m, a                ; первая клетка
            inx h
            mov a, b
            add a
            mov m, a                ; клеток
            inx h
            inx h
            push h
            ; столбцов текста на точку: 36 / (y - горизонт)
            mov a, c
            add a
            mov e, a
            mvi d, 0
            lxi h, inverse
            dad d
            mov e, m
            inx h
            mov d, m
            push b
            mvi a, 36
            call fraction
            pop b
            xchg                    ; DE = шаг, 8.8
            mov a, b
            add a
            add a
            mov c, a                ; точек
            ; от середины экрана на половину строки влево
            lxi h, c_width / 2 * 256
@left:
            mov a, l
            sub e
            mov l, a
            mov a, h
            sbb d
            mov h, a
            mov a, l
            sub e
            mov l, a
            mov a, h
            sbb d
            mov h, a
            dcr b
            jnz @left
@dot:
            mov a, h
            push h
            lhld c_free
            mov m, a
            inx h
            shld c_free
            pop h
            dad d
            dcr c
            jnz @dot
            pop h
            lda c_row
            inr a
            cpi c_last + 1
            jnz @row
            ret

crawl_draw:
            lxi h, c_columns
            shld c_free
            lxi h, c_rows
            mvi a, c_first
crawl_row:
            sta c_row
            ; строка буквы: сдвиг минус удаление, вниз по модулю c_pitch
            lda crawl_shift
            sub m
            inx h
            mvi b, 0
            jp @here
@back:
            inr b
            adi c_pitch
            jnc @back
@here:
            mov e, a                ; строка внутри буквы
            lda crawl_line
            sub b
            ani 7
            adi HIGH(c_lines)
            mov d, a
            mov b, m                ; первая клетка
            inx h
            mov c, m                ; клеток
            inx h
            inx h
            push h
            mov a, e
            cpi 7
            jnc crawl_gap
            push d
            push b
            mov e, a
            inr e
            mvi a, 80h
@bit:
            rlc
            dcr e
            jnz @bit
            sta crawl_bit_1 + 1
            sta crawl_bit_2 + 1
            lda c_row
            rar
            lxi h, 0201h
            jnc $+6
            lxi h, 0410h
            mov a, l
            sta crawl_left + 1
            mov a, h
            sta crawl_right + 1
            lda c_row
            call row_addr
            pop b
            mov e, b
            mvi d, 0
            dad d
            mov a, l
            add c
            sta crawl_end + 1
            pop d
            mov b, h
            mov c, l
            lxi h, 0
            dad sp
            shld saved_sp
            lhld c_free
            sphl
crawl_cell:
            pop h
            mov e, l
            ldax d
crawl_bit_1: ani 0
            jz $+5
crawl_left: mvi a, 0
            mov l, a
            mov e, h
            ldax d
crawl_bit_2: ani 0
            jz $+5
crawl_right: mvi a, 0
            ora l
            jz @empty
            mov l, a
            ldax b
            ora l
            stax b
@empty:
            inx b
            mov a, c
crawl_end:  cpi 0
            jnz crawl_cell
            lxi h, 0
            dad sp
            shld c_free
            lhld saved_sp
            sphl
            jmp crawl_next_row
crawl_gap:
            lhld c_free
            mvi b, 0
            dad b
            dad b
            shld c_free
crawl_next_row:
            pop h
            lda c_row
            inr a
            cpi c_last + 1
            jnz crawl_row
            ret
scenes:     dw scene_logo, scene_solids, scene_globe, scene_tunnel, scene_ball
            dw scene_maze, scene_crawl, 0
; Икосаэдр: вершин 12, граней 20
mesh_ico:   db 12, 20
            db 0, 32, 51,  32, 51, 0,  51, 0, 32,  0, 32, -51
            db 32, -51, 0,  -51, 0, 32,  0, -32, 51,  -32, 51, 0
            db 51, 0, -32,  0, -32, -51,  -32, -51, 0,  -51, 0, -32
            db 2, 1, 0, 0, 36, 36, 36, 89
            db 0, 1, 7, 7, 0, 58, 22, 89
            db 6, 2, 0, 0, 22, 0, 58, 89
            db 0, 5, 6, 6, -22, 0, 58, 89
            db 7, 5, 0, 0, -36, 36, 36, 89
            db 1, 2, 8, 8, 58, 22, 0, 89
            db 1, 3, 7, 7, 0, 58, -22, 89
            db 8, 3, 1, 1, 36, 36, -36, 89
            db 6, 4, 2, 2, 36, -36, 36, 89
            db 2, 4, 8, 8, 58, -22, 0, 89
            db 11, 7, 3, 3, -36, 36, -36, 89
            db 3, 8, 9, 9, 22, 0, -58, 89
            db 3, 9, 11, 11, -22, 0, -58, 89
            db 4, 6, 10, 10, 0, -58, 22, 89
            db 9, 8, 4, 4, 36, -36, -36, 89
            db 10, 9, 4, 4, 0, -58, -22, 89
            db 10, 6, 5, 5, -36, -36, 36, 89
            db 5, 7, 11, 11, -58, 22, 0, 89
            db 11, 10, 5, 5, -58, -22, 0, 89
            db 9, 10, 11, 11, -36, -36, -36, 89
; Корабль Cobra Mk III: вершин 28, граней 11. Бит 7: рисуются только рёбра
mesh_ship:  db 28, 128 + 11
            db 15, 0, -33,  -15, 0, -33,  0, -12, -9,  -55, 1, 6
            db 55, 1, 6,  -40, -7, 21,  40, -7, 21,  59, 4, 21
            db -59, 4, 21,  0, -12, 21,  -15, 11, 21,  15, 11, 21
            db -17, -4, 21,  -4, -6, 21,  4, -6, 21,  17, -4, 21
            db 17, 6, 21,  4, 7, 21,  -4, 7, 21,  -17, 6, 21
            db 0, 0, -33,  0, 0, -39,  -37, 3, 21,  -37, -3, 21
            db -40, 0, 21,  37, -3, 21,  40, 0, 21,  37, 3, 21
; Нормали и пороги видимости
            db 0, -55, -28, 116
            db 0, 61, -13, 123
            db 18, -57, -17, 117
            db 10, 60, -12, 121
            db -18, -57, -17, 117
            db -10, 60, -12, 121
            db -7, -62, 0, 118
            db 7, -62, 0, 118
            db -32, -53, 0, 106
            db 32, -53, 0, 106
            db 0, 0, 62, 111
; Рёбра: две вершины и две грани по 4 бита
            db 38
            db 0, 1, 1,  0, 4, 35,  1, 3, 69,  3, 8, 88,  4, 7, 57
            db 6, 7, 154,  6, 9, 122,  5, 9, 106,  5, 8, 138,  2, 5, 70
            db 2, 6, 39,  3, 5, 72,  4, 6, 41,  1, 2, 4,  0, 2, 2
            db 8, 10, 90,  10, 11, 26,  7, 11, 58,  1, 10, 21,  0, 11, 19
            db 1, 5, 68,  0, 6, 34,  2, 9, 103,  12, 13, 170,  18, 19, 170
            db 14, 15, 170,  16, 17, 170,  15, 16, 170,  14, 17, 170,  13, 18, 170
            db 12, 19, 170,  22, 24, 170,  23, 24, 170,  22, 23, 170,  25, 26, 170
            db 26, 27, 170,  25, 27, 170,  20, 21, 1
; Объёмные буквы 3D: вершин 48, граней 44
mesh_logo:  db 48, 44
            db -49, -35, -10,  -5, -35, -10,  -5, -35, 10,  -49, -35, 10
            db -5, 35, -10,  -5, 35, 10,  -49, 35, -10,  -49, 35, 10
            db -49, 22, -10,  -49, 22, 10,  -18, 22, -10,  -18, 22, 10
            db -18, 6, -10,  -18, 6, 10,  -39, 6, -10,  -39, 6, 10
            db -39, -6, -10,  -39, -6, 10,  -18, -6, -10,  -18, -6, 10
            db -18, -22, -10,  -18, -22, 10,  -49, -22, -10,  -49, -22, 10
            db 5, -35, -10,  35, -35, -10,  35, -35, 10,  5, -35, 10
            db 49, -21, -10,  49, -21, 10,  49, 21, -10,  49, 21, 10
            db 35, 35, -10,  35, 35, 10,  5, 35, -10,  5, 35, 10
            db 18, -22, -10,  18, 22, -10,  18, 22, 10,  18, -22, 10
            db 30, 22, -10,  30, 22, 10,  36, 14, -10,  36, 14, 10
            db 36, -14, -10,  36, -14, 10,  30, -22, -10,  30, -22, 10
            db 0, 1, 2, 3, 0, -62, 0, 99
            db 1, 4, 5, 2, 62, 0, 0, 132
            db 4, 6, 7, 5, 0, 62, 0, 99
            db 6, 8, 9, 7, -62, 0, 0, 88
            db 8, 10, 11, 9, 0, -62, 0, 146
            db 10, 12, 13, 11, -62, 0, 0, 113
            db 12, 14, 15, 13, 0, 62, 0, 123
            db 14, 16, 17, 15, -62, 0, 0, 96
            db 16, 18, 19, 17, 0, -62, 0, 123
            db 18, 20, 21, 19, -62, 0, 0, 113
            db 20, 22, 23, 21, 0, 62, 0, 146
            db 22, 0, 3, 23, -62, 0, 0, 88
            db 22, 20, 1, 128, 0, 0, -62, 120
            db 3, 2, 21, 151, 0, 0, 62, 120
            db 20, 10, 4, 129, 0, 0, -62, 120
            db 2, 5, 11, 149, 0, 0, 62, 120
            db 6, 4, 10, 136, 0, 0, -62, 120
            db 9, 11, 5, 135, 0, 0, 62, 120
            db 14, 12, 18, 144, 0, 0, -62, 120
            db 17, 19, 13, 143, 0, 0, 62, 120
            db 24, 25, 26, 27, 0, -62, 0, 99
            db 25, 28, 29, 26, 44, -44, 0, 87
            db 28, 30, 31, 29, 62, 0, 0, 88
            db 30, 32, 33, 31, 44, 44, 0, 87
            db 32, 34, 35, 33, 0, 62, 0, 99
            db 34, 24, 27, 35, -62, 0, 0, 132
            db 36, 37, 38, 39, 62, 0, 0, 113
            db 37, 40, 41, 38, 0, -62, 0, 146
            db 40, 42, 43, 41, -50, -37, 0, 159
            db 42, 44, 45, 43, -62, 0, 0, 158
            db 44, 46, 47, 45, -50, 37, 0, 159
            db 46, 36, 39, 47, 0, 62, 0, 146
            db 34, 37, 36, 152, 0, 0, -62, 120
            db 27, 39, 38, 163, 0, 0, 62, 120
            db 36, 46, 25, 152, 0, 0, -62, 120
            db 27, 26, 47, 167, 0, 0, 62, 120
            db 46, 44, 28, 153, 0, 0, -62, 120
            db 26, 29, 45, 175, 0, 0, 62, 120
            db 44, 42, 30, 156, 0, 0, -62, 120
            db 29, 31, 43, 173, 0, 0, 62, 120
            db 42, 40, 32, 158, 0, 0, -62, 120
            db 31, 33, 41, 171, 0, 0, 62, 120
            db 40, 37, 34, 160, 0, 0, -62, 120
            db 33, 35, 38, 169, 0, 0, 62, 120

; Четверть синуса, * 63
quarter_sin:
            db 0, 2, 3, 5, 6, 8, 9, 11, 12, 14, 15, 17, 18, 20, 21, 23
            db 24, 26, 27, 28, 30, 31, 32, 34, 35, 36, 38, 39, 40, 41, 42, 43
            db 45, 46, 47, 48, 49, 50, 51, 52, 52, 53, 54, 55, 56, 56, 57, 58
            db 58, 59, 59, 60, 60, 61, 61, 61, 62, 62, 62, 63, 63, 63, 63, 63
            db 63

; Перспектива по (z + 128) / 4: множители x и y
zoom_x:
            db 144, 141, 137, 134, 132, 129, 126, 124, 121, 119, 117, 115, 112, 110, 108, 107
            db 105, 103, 101, 100, 98, 97, 95, 94, 92, 91, 90, 88, 87, 86, 85, 84
            db 82, 81, 80, 79, 78, 77, 76, 75, 75, 74, 73, 72, 71, 70, 69, 69
            db 68, 67, 66, 66, 65, 64, 64, 63, 62, 62, 61, 61, 60, 59, 59, 58
zoom_y:
            db 107, 105, 103, 100, 98, 96, 94, 92, 91, 89, 87, 86, 84, 82, 81, 80
            db 78, 77, 76, 75, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62
            db 62, 61, 60, 59, 58, 58, 57, 56, 56, 55, 54, 54, 53, 52, 52, 51
            db 51, 50, 50, 49, 49, 48, 48, 47, 47, 46, 46, 45, 45, 44, 44, 44

; 65536 / dy
inverse:
            dw 0, 65535, 32768, 21845, 16384, 13107, 10923, 9362, 8192, 7282, 6554, 5958
            dw 5461, 5041, 4681, 4369, 4096, 3855, 3641, 3449, 3277, 3121, 2979, 2849
            dw 2731, 2621, 2521, 2427, 2341, 2260, 2185, 2114, 2048, 1986, 1928, 1872
            dw 1820, 1771, 1725, 1680, 1638, 1598, 1560, 1524, 1489, 1456, 1425, 1394
            dw 1365, 1337, 1311, 1285, 1260, 1237, 1214, 1192, 1170, 1150, 1130, 1111
            dw 1092, 1074, 1057, 1040, 1024, 1008, 993, 978, 964, 950, 936, 923

; Мяч 24x18 клеток: маска и 4 фазы поворота на четверть шашки. Ещё 4 фазы
; получаются инверсией. Клетка = полбайта, бит 3 вместо 10h.
ball_art:
            db 00h, 00h, 00h, 0Ch, 0CFh, 0FFh, 0FFh, 0FCh, 0C0h, 00h, 00h, 00h, 00h, 00h, 0Ch, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0C0h, 00h, 00h, 00h, 04h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 80h, 00h, 00h, 4Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0F8h, 00h
            db 04h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 80h, 0Fh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0F0h, 6Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0F9h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 6Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0F9h
            db 0Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0F0h, 02h, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 10h, 00h, 2Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0F1h, 00h, 00h, 02h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 10h, 00h
            db 00h, 00h, 03h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 30h, 00h, 00h, 00h, 00h, 00h, 03h
            db 3Fh, 0FFh, 0FFh, 0F3h, 30h, 00h, 00h, 00h, 00h, 00h, 00h, 08h, 4Dh, 0C0h, 0CFh, 0C0h
            db 00h, 00h, 00h, 00h, 00h, 00h, 0Ch, 90h, 0E3h, 00h, 2Fh, 0FFh, 0D8h, 00h, 00h, 00h
            db 00h, 00h, 27h, 0FFh, 0F0h, 00h, 02h, 7Fh, 0FFh, 0Ch, 80h, 00h, 00h, 41h, 06h, 0FFh
            db 0F9h, 00h, 00h, 0CBh, 00h, 02h, 0F8h, 00h, 04h, 90h, 0Eh, 0FFh, 0FFh, 0CCh, 0FFh, 0FDh
            db 00h, 00h, 2Fh, 80h, 0Fh, 00h, 0Fh, 33h, 00h, 6Fh, 0FFh, 0FFh, 90h, 00h, 07h, 0F0h
            db 69h, 0CCh, 0F8h, 00h, 00h, 0Fh, 0FFh, 0FFh, 0F8h, 00h, 0Eh, 30h, 06h, 0FFh, 0F9h, 00h
            db 00h, 07h, 0FFh, 0FFh, 0F1h, 0CFh, 0FFh, 80h, 06h, 0FFh, 0F9h, 00h, 00h, 02h, 0F3h, 30h
            db 00h, 0FFh, 0FFh, 90h, 06h, 0FFh, 0FFh, 00h, 0Ch, 0CFh, 80h, 00h, 00h, 6Fh, 0FFh, 90h
            db 02h, 0FFh, 0F3h, 4Fh, 0FFh, 0FFh, 0D0h, 00h, 00h, 6Fh, 0FFh, 90h, 0Ch, 0B0h, 00h, 2Fh
            db 0FFh, 0FFh, 0F0h, 00h, 00h, 2Fh, 33h, 69h, 0Fh, 0D0h, 00h, 06h, 0FFh, 0FFh, 0F9h, 00h
            db 0CCh, 0F0h, 00h, 0F0h, 02h, 0F8h, 00h, 00h, 7Fh, 0FFh, 33h, 0FFh, 0FFh, 0B0h, 06h, 10h
            db 00h, 2Fh, 80h, 00h, 0E3h, 00h, 00h, 6Fh, 0FFh, 90h, 41h, 00h, 00h, 02h, 30h, 0FFh
            db 0FDh, 80h, 00h, 0Fh, 0FFh, 0D8h, 00h, 00h, 00h, 00h, 00h, 27h, 0FFh, 0F8h, 00h, 0CBh
            db 06h, 30h, 00h, 00h, 00h, 00h, 00h, 00h, 03h, 0F3h, 03h, 71h, 20h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 0Ch, 0CCh, 0CEh, 0CCh, 00h, 00h, 00h, 00h, 00h, 00h, 04h, 0B0h
            db 0CAh, 00h, 02h, 0FFh, 0FCh, 00h, 00h, 00h, 00h, 00h, 23h, 6Fh, 0FFh, 80h, 00h, 07h
            db 0FFh, 34h, 80h, 00h, 00h, 4Bh, 00h, 0EFh, 0FFh, 0D0h, 00h, 0CCh, 80h, 00h, 78h, 00h
            db 04h, 0F0h, 00h, 0FFh, 0FFh, 35h, 0FFh, 0FFh, 0F8h, 00h, 07h, 80h, 0Fh, 90h, 00h, 0A3h
            db 00h, 00h, 0FFh, 0FFh, 0FFh, 00h, 00h, 0F0h, 6Fh, 5Ch, 0FFh, 90h, 00h, 00h, 6Fh, 0FFh
            db 0FFh, 90h, 0Ch, 0A0h, 10h, 0FFh, 0FFh, 0D0h, 00h, 00h, 0Fh, 0FFh, 0F3h, 3Fh, 0FFh, 0F0h
            db 00h, 7Fh, 0FFh, 0F0h, 00h, 00h, 0Ah, 30h, 00h, 06h, 0FFh, 0F0h, 00h, 6Fh, 0FFh, 0F9h
            db 0Ch, 0CFh, 0FFh, 00h, 00h, 06h, 0FFh, 0F0h, 80h, 2Fh, 0F3h, 32h, 0FFh, 0FFh, 0FFh, 80h
            db 00h, 00h, 0FFh, 0F0h, 0Ch, 0C0h, 00h, 00h, 7Fh, 0FFh, 0FFh, 0D0h, 00h, 00h, 33h, 09h
            db 0Fh, 0FDh, 00h, 00h, 0Fh, 0FFh, 0FFh, 0F0h, 0CCh, 0FFh, 00h, 60h, 02h, 0FFh, 80h, 00h
            db 02h, 0FFh, 33h, 06h, 0FFh, 0F9h, 04h, 10h, 00h, 2Fh, 0F8h, 00h, 0CCh, 80h, 00h, 06h
            db 0FFh, 0F1h, 00h, 00h, 00h, 02h, 33h, 3Fh, 0FFh, 0F8h, 00h, 00h, 0FFh, 78h, 10h, 00h
            db 00h, 00h, 00h, 02h, 7Fh, 0FFh, 0C0h, 0CCh, 04h, 30h, 00h, 00h, 00h, 00h, 00h, 01h
            db 08h, 0FFh, 02h, 73h, 20h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 06h, 0FCh, 0Ch, 0DCh
            db 80h, 00h, 00h, 00h, 00h, 00h, 04h, 0E9h, 0CCh, 0C0h, 00h, 27h, 0FDh, 80h, 00h, 00h
            db 00h, 00h, 83h, 0Fh, 0FFh, 0F8h, 00h, 00h, 3Fh, 31h, 80h, 00h, 00h, 4Fh, 00h, 07h
            db 0FFh, 0FFh, 80h, 0CCh, 0FDh, 00h, 00h, 00h, 04h, 0F9h, 00h, 06h, 0FFh, 33h, 0Fh, 0FFh
            db 0FFh, 90h, 02h, 80h, 0Eh, 0F1h, 00h, 0CAh, 00h, 00h, 06h, 0FFh, 0FFh, 0F8h, 00h, 20h
            db 4Fh, 3Ch, 0FFh, 0FFh, 00h, 00h, 00h, 0FFh, 0FFh, 0FDh, 0Ch, 0C0h, 90h, 0Fh, 0FFh, 0FFh
            db 80h, 00h, 00h, 6Fh, 0F3h, 30h, 7Fh, 0F9h, 90h, 0Fh, 0FFh, 0FFh, 90h, 00h, 0Ch, 0C0h
            db 00h, 00h, 6Fh, 0F9h, 90h, 06h, 0FFh, 0FFh, 0FCh, 0CFh, 0FFh, 0F9h, 00h, 00h, 0Fh, 0F9h
            db 90h, 02h, 0F3h, 30h, 06h, 0FFh, 0FFh, 0FDh, 00h, 00h, 0Fh, 0F9h, 6Ch, 0CFh, 80h, 00h
            db 00h, 0FFh, 0FFh, 0FFh, 00h, 00h, 0C3h, 08h, 07h, 0FFh, 0D0h, 00h, 00h, 6Fh, 0FFh, 0FFh
            db 5Ch, 0FFh, 0B0h, 40h, 00h, 7Fh, 0F9h, 00h, 00h, 0Fh, 33h, 00h, 6Fh, 0FFh, 90h, 00h
            db 00h, 2Fh, 0FFh, 80h, 0CCh, 0FDh, 00h, 00h, 2Fh, 0FFh, 00h, 00h, 00h, 00h, 0B3h, 03h
            db 0FFh, 0FFh, 0D0h, 00h, 0Fh, 3Dh, 10h, 00h, 00h, 00h, 01h, 80h, 27h, 0FFh, 0FCh, 0CCh
            db 94h, 20h, 00h, 00h, 00h, 00h, 00h, 01h, 08h, 0CFh, 0C0h, 63h, 30h, 00h, 00h, 00h
            db 00h, 00h, 00h, 04h, 02h, 7Fh, 00h, 0DCh, 80h, 00h, 00h, 00h, 00h, 00h, 00h, 0EFh
            db 0CCh, 0FCh, 00h, 02h, 7Fh, 0C0h, 00h, 00h, 00h, 00h, 0D2h, 00h, 0FFh, 0FFh, 0D0h, 00h
            db 03h, 33h, 00h, 00h, 00h, 4Fh, 0B0h, 00h, 6Fh, 0FFh, 0FDh, 0CCh, 0FFh, 0D0h, 00h, 00h
            db 00h, 0EFh, 90h, 00h, 6Fh, 33h, 00h, 7Fh, 0FFh, 0FDh, 00h, 00h, 06h, 0FFh, 00h, 0CCh
            db 0F0h, 00h, 00h, 0Fh, 0FFh, 0FFh, 80h, 00h, 0Fh, 33h, 0FFh, 0FFh, 0F8h, 00h, 00h, 02h
            db 0FFh, 0FFh, 0FCh, 0C9h, 0F0h, 00h, 0FFh, 0FFh, 0FDh, 00h, 00h, 00h, 73h, 30h, 07h, 0FDh
            db 0F0h, 00h, 6Fh, 0FFh, 0FFh, 00h, 0Ch, 0CFh, 90h, 00h, 06h, 0FFh, 0F0h, 00h, 6Fh, 0FFh
            db 0F3h, 5Fh, 0FFh, 0FFh, 0F0h, 00h, 02h, 0FFh, 0F0h, 00h, 03h, 30h, 00h, 0Fh, 0FFh, 0FFh
            db 0F8h, 00h, 00h, 0FBh, 65h, 0CFh, 0F9h, 00h, 00h, 06h, 0FFh, 0FFh, 0F9h, 00h, 0CAh, 00h
            db 00h, 0FFh, 0FFh, 00h, 00h, 00h, 0FFh, 0FFh, 35h, 0FFh, 0F9h, 00h, 00h, 2Fh, 0FFh, 0D0h
            db 00h, 00h, 0A3h, 00h, 00h, 0FFh, 0F0h, 00h, 00h, 02h, 0FFh, 0FDh, 0CCh, 0FFh, 0F8h, 00h
            db 04h, 0FFh, 10h, 00h, 00h, 00h, 0E3h, 00h, 2Fh, 0FFh, 0FDh, 00h, 06h, 37h, 10h, 00h
            db 00h, 00h, 03h, 0C0h, 00h, 7Fh, 0FFh, 5Ch, 0F1h, 20h, 00h, 00h, 00h, 00h, 00h, 03h
            db 0Ch, 4Ch, 0CCh, 0C3h, 30h, 00h, 00h, 00h
; Пол: глубина строк точек (32 = одна шашка) и смещение, при котором
; линия схода идёт через середину экрана
floor_depths:
            db 64, 160, 107, 80, 166, 53, 229, 168, 121, 83, 52, 27, 5, 242, 226, 212
            db 200, 188, 179, 170, 162, 154, 147, 141, 136, 130, 126, 121, 117, 113, 109, 106
            db 103, 100
floor_middle:
            db 0, 2, 0, 2, 2, 6, 6, 2, 12, 2, 10, 18, 0, 6, 12, 18
            db 24, 30, 36, 2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42, 46, 50
            db 54, 58

; Четверть синуса на 129 углов, * 255
sine_quarter:
            db 0, 3, 6, 9, 13, 16, 19, 22, 25, 28, 31, 34, 37, 41, 44, 47
            db 50, 53, 56, 59, 62, 65, 68, 71, 74, 77, 80, 83, 86, 89, 92, 95
            db 98, 100, 103, 106, 109, 112, 115, 117, 120, 123, 126, 128, 131, 134, 136, 139
            db 142, 144, 147, 149, 152, 154, 157, 159, 162, 164, 167, 169, 171, 174, 176, 178
            db 180, 183, 185, 187, 189, 191, 193, 195, 197, 199, 201, 203, 205, 207, 208, 210
            db 212, 214, 215, 217, 219, 220, 222, 223, 225, 226, 228, 229, 231, 232, 233, 234
            db 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 247, 248, 249, 249
            db 250, 251, 251, 252, 252, 253, 253, 253, 254, 254, 254, 255, 255, 255, 255, 255
            db 255
; 256 / cos для тех же углов: путь луча между линиями сетки
secant:
            dw 256, 256, 256, 256, 256, 256, 257, 257, 257, 258, 258, 258
            dw 259, 259, 260, 260, 261, 262, 262, 263, 264, 265, 266, 267
            dw 268, 269, 270, 271, 272, 273, 274, 276, 277, 279, 280, 282
            dw 283, 285, 287, 288, 290, 292, 294, 296, 298, 301, 303, 305
            dw 308, 310, 313, 316, 319, 322, 325, 328, 331, 335, 338, 342
            dw 346, 349, 353, 358, 362, 367, 371, 376, 381, 386, 392, 398
            dw 404, 410, 416, 423, 430, 437, 445, 453, 461, 469, 479, 488
            dw 498, 508, 519, 531, 543, 556, 569, 584, 599, 615, 632, 650
            dw 669, 689, 711, 735, 760, 787, 816, 848, 882, 919, 960, 1004
            dw 1054, 1108, 1168, 1236, 1312, 1399, 1497, 1612, 1745, 1902, 2091, 2323
            dw 2612, 2984, 3480, 4175, 5217, 6955, 10431, 16384, 16384
; Поправка высоты стены к краям экрана: 256 / cos - 256, половина экрана
fish_eye:
            db 0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4
            db 5, 6, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20
            db 21, 23, 24, 26, 27, 29, 31, 32
; Карта 16x16, по 2 бита: 0 пусто, 1 кирпич, 2 металл, 3 вывеска
maze_map:
            db 55h, 55h, 55h, 55h, 40h, 10h, 00h, 01h, 40h, 10h, 0A2h, 81h, 40h, 00h, 80h, 81h
            db 40h, 10h, 80h, 81h, 57h, 50h, 80h, 81h, 40h, 00h, 0AEh, 81h, 40h, 00h, 00h, 03h
            db 42h, 08h, 20h, 81h, 40h, 00h, 00h, 03h, 54h, 55h, 54h, 55h, 40h, 04h, 00h, 01h
            db 0C0h, 00h, 00h, 01h, 40h, 04h, 0Ch, 31h, 40h, 04h, 00h, 01h, 55h, 75h, 57h, 55h
; Текстуры стен 16x16, по 2 бита, столбцами сверху вниз
wall_art:
            db 0FEh, 3Ah, 8Fh, 0E2h, 0EAh, 3Ah, 8Eh, 0A2h, 0EAh, 3Ah, 8Eh, 0A2h, 0EAh, 00h, 0Eh, 0A2h
            db 0EAh, 3Fh, 8Eh, 0A2h, 0EAh, 3Ah, 8Eh, 0A2h, 0EAh, 3Ah, 8Eh, 0A2h, 00h, 3Ah, 8Eh, 0A2h
            db 0FEh, 3Ah, 8Eh, 0A2h, 0EAh, 3Ah, 80h, 02h, 0EAh, 3Ah, 8Fh, 0E2h, 0EAh, 3Ah, 8Eh, 0A2h
            db 0EAh, 3Ah, 8Eh, 0A2h, 0EAh, 3Ah, 8Eh, 0A2h, 0EAh, 3Ah, 8Eh, 0A2h, 0EAh, 00h, 0Eh, 0A2h
            db 0FFh, 0FFh, 0FFh, 0FEh, 0D5h, 55h, 55h, 56h, 0D1h, 55h, 55h, 46h, 0D5h, 0AAh, 0AAh, 0D6h
            db 0D5h, 80h, 00h, 0D6h, 0D5h, 8Fh, 0FCh, 0D6h, 0D5h, 8Ch, 0Ch, 0D6h, 0D5h, 8Ch, 0CCh, 0D6h
            db 0D5h, 8Ch, 0CCh, 0D6h, 0D5h, 8Ch, 0Ch, 0D6h, 0D5h, 8Fh, 0FCh, 0D6h, 0D5h, 80h, 00h, 0D6h
            db 0D5h, 0BFh, 0FFh, 0D6h, 0D1h, 55h, 55h, 46h, 0D5h, 55h, 55h, 56h, 0EAh, 0AAh, 0AAh, 0AAh
            db 0AAh, 0AAh, 0A8h, 0E8h, 80h, 00h, 08h, 0E8h, 8Fh, 0FFh, 0C8h, 0E8h, 8Ch, 30h, 08h, 0E8h
            db 8Ch, 30h, 08h, 0E8h, 8Fh, 0F0h, 08h, 0E8h, 80h, 00h, 08h, 0E8h, 80h, 00h, 08h, 00h
            db 8Fh, 0FFh, 0C8h, 0E8h, 80h, 30h, 08h, 0E8h, 80h, 0CCh, 08h, 0E8h, 83h, 03h, 08h, 0E8h
            db 8Ch, 00h, 0C8h, 0E8h, 80h, 00h, 08h, 0E8h, 80h, 00h, 08h, 0E8h, 0AAh, 0AAh, 0A8h, 0E8h
; Монстр 16x16, по 2 бита столбцами: 0 прозрачно, 1 чёрный, 2 серый, 3 белый.
; Три картинки: рот закрыт, рот открыт, взрыв
monster_art:
            db 00h, 0Fh, 0F0h, 00h, 00h, 0FFh, 0FEh, 00h, 03h, 0FFh, 0FEh, 0A0h, 0F3h, 0F5h, 5Fh, 0E0h
            db 3Fh, 0DAh, 0A7h, 0F8h, 0Fh, 6Bh, 0E9h, 0D8h, 3Fh, 6Fh, 0F9h, 0FAh, 0FFh, 6Dh, 79h, 0DAh
            db 0FFh, 6Dh, 79h, 0DAh, 3Fh, 6Fh, 0F9h, 0FAh, 0Fh, 6Bh, 0E9h, 0D8h, 3Fh, 0DAh, 0A7h, 0F8h
            db 0F3h, 0F5h, 5Fh, 0E0h, 03h, 0FFh, 0FEh, 0A0h, 00h, 0FFh, 0FEh, 00h, 00h, 0Fh, 0F0h, 00h
            db 00h, 3Fh, 00h, 00h, 00h, 0FFh, 0FEh, 00h, 03h, 0FFh, 0FFh, 0A0h, 0F3h, 0D5h, 0F5h, 68h
            db 3Fh, 0EAh, 77h, 58h, 0Fh, 6Ah, 0B5h, 7Ah, 3Fh, 6Fh, 0D7h, 56h, 0FFh, 6Dh, 0D5h, 76h
            db 0FFh, 6Dh, 0D5h, 76h, 3Fh, 6Fh, 0D7h, 56h, 0Fh, 6Ah, 0B5h, 7Ah, 3Fh, 0EAh, 77h, 58h
            db 0F3h, 0D5h, 0F5h, 68h, 03h, 0FFh, 0FFh, 0A0h, 00h, 0FFh, 0FEh, 00h, 00h, 3Fh, 00h, 00h
            db 00h, 00h, 00h, 00h, 0Ch, 32h, 8Ch, 30h, 0C0h, 83h, 0C2h, 03h, 02h, 04h, 10h, 80h
            db 0Ah, 30h, 0Ch, 0A0h, 33h, 50h, 05h, 0CCh, 01h, 0C3h, 0C3h, 40h, 0Ch, 0Dh, 70h, 30h
            db 0CCh, 0Dh, 70h, 33h, 01h, 0C3h, 0C3h, 40h, 03h, 50h, 05h, 0C0h, 3Ah, 30h, 0Ch, 0ACh
            db 02h, 04h, 10h, 80h, 00h, 83h, 0C2h, 00h, 0CCh, 32h, 8Ch, 33h, 00h, 00h, 00h, 00h
; Пистолет от первого лица
gun_art:
            db 8, 14
            db 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 00h, 14h, 14h, 00h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 04h, 15h, 16h, 10h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 04h, 05h, 05h, 01h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 00h, 15h, 15h, 15h, 15h, 00h, 0FFh, 0FFh, 0FFh, 0FFh
            db 0FFh, 00h, 04h, 14h, 14h, 05h, 04h, 04h, 01h, 14h, 14h, 10h, 00h, 0FFh
            db 00h, 16h, 17h, 17h, 17h, 04h, 05h, 05h, 01h, 17h, 17h, 17h, 15h, 00h
            db 04h, 17h, 11h, 17h, 17h, 14h, 14h, 14h, 14h, 17h, 17h, 06h, 17h, 10h
            db 06h, 17h, 17h, 12h, 17h, 17h, 17h, 17h, 17h, 17h, 05h, 17h, 17h, 11h
; Вспышка выстрела
flash_art:
            db 4, 10
            db 04h, 0FFh, 05h, 0FFh, 16h, 10h, 04h, 01h, 04h, 0FFh
            db 0FFh, 03h, 14h, 17h, 17h, 17h, 15h, 12h, 01h, 0FFh
            db 02h, 07h, 13h, 06h, 17h, 17h, 02h, 17h, 03h, 0FFh
            db 12h, 01h, 12h, 04h, 17h, 15h, 02h, 10h, 03h, 10h
; Лицо на панели
face_art:
            db 7, 8
            db 0FFh, 16h, 17h, 17h, 17h, 17h, 15h, 0FFh
            db 06h, 13h, 01h, 00h, 00h, 02h, 07h, 11h
            db 06h, 00h, 07h, 11h, 06h, 13h, 00h, 11h
            db 06h, 00h, 00h, 04h, 10h, 00h, 00h, 11h
            db 06h, 00h, 10h, 00h, 00h, 04h, 00h, 11h
            db 02h, 15h, 02h, 03h, 03h, 01h, 16h, 01h
            db 0FFh, 0FFh, 03h, 03h, 03h, 03h, 0FFh, 0FFh

; Суша: 128 долгот x 60 широт в равновеликой проекции, парами строк:
; 2 бита на долготу (верхняя и нижняя точка). По данным Natural Earth
earth_map:
            db 00h, 00h, 00h, 00h, 01h, 45h, 54h, 5Ah, 0FFh, 0F0h, 2Ah, 0FFh, 0FFh, 0FFh, 80h, 00h
            db 00h, 0AAh, 80h, 00h, 05h, 00h, 55h, 55h, 7Fh, 55h, 55h, 50h, 05h, 40h, 00h, 00h
            db 0A8h, 1Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FEh, 0A0h, 5Ah, 0A0h, 2Fh, 0EAh, 00h, 08h, 00h
            db 05h, 7Ah, 0FFh, 75h, 0FFh, 0FFh, 0DFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FAh
            db 00h, 00h, 80h, 02h, 0AFh, 0FFh, 0FFh, 0FDh, 54h, 0FFh, 0F5h, 00h, 00h, 00h, 00h, 1Dh
            db 01h, 0A1h, 7Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0A0h, 01h, 0F0h, 00h
            db 00h, 00h, 00h, 00h, 02h, 0FFh, 0FFh, 0FFh, 0FDh, 0FEh, 0EBh, 40h, 00h, 00h, 00h, 0Fh
            db 7Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0F8h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 0FFh, 0FFh, 0FFh, 0FFh, 0FEh, 0A8h, 00h, 00h, 00h, 00h, 15h
            db 0EAh, 0EFh, 0F8h, 2Fh, 0C7h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 84h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 0FFh, 0FFh, 0FFh, 0FFh, 0E0h, 00h, 00h, 00h, 00h, 00h, 3Fh
            db 00h, 22h, 5Fh, 0FFh, 0E3h, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FAh, 0F0h, 10h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 2Fh, 0FFh, 0FFh, 0FFh, 80h, 00h, 00h, 00h, 00h, 00h, 15h
            db 0FFh, 00h, 00h, 3Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FCh, 24h, 0A0h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 0FFh, 0FAh, 0A8h, 00h, 00h, 00h, 00h, 00h, 00h, 7Fh
            db 0FFh, 0F7h, 0FFh, 0FFh, 0EFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FCh, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 6Fh, 0C0h, 02h, 80h, 00h, 00h, 00h, 00h, 03h, 0FFh
            db 0FFh, 0FFh, 0FFh, 3Fh, 0F3h, 0AAh, 0FFh, 0FFh, 0FFh, 0FFh, 0F8h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 0Fh, 0C0h, 42h, 00h, 00h, 00h, 00h, 00h, 0Fh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0CFh, 0FFh, 0C0h, 2Fh, 0FEh, 3Fh, 0FAh, 80h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 02h, 0B7h, 0C0h, 0Ah, 80h, 00h, 00h, 00h, 0Fh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0D3h, 0FEh, 00h, 0Fh, 0E0h, 2Fh, 0F0h, 00h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 02h, 0B0h, 00h, 00h, 00h, 00h, 00h, 0Fh, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FEh, 0A0h, 00h, 0Bh, 00h, 03h, 0FCh, 00h, 40h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 05h, 7Fh, 70h, 00h, 00h, 00h, 03h, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 0F0h, 00h, 02h, 40h, 01h, 20h, 00h, 40h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 0BFh, 0FDh, 40h, 00h, 00h, 00h, 0BAh
            db 0AFh, 0FFh, 0FFh, 0FFh, 0E0h, 00h, 00h, 80h, 06h, 40h, 10h, 80h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 0FFh, 0FFh, 0F0h, 00h, 00h, 00h, 00h
            db 03h, 0FFh, 0FFh, 0FFh, 80h, 00h, 00h, 00h, 03h, 0C1h, 0F0h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 02h, 0FFh, 0FFh, 0FDh, 40h, 00h, 00h, 00h
            db 02h, 0FFh, 0FFh, 0F8h, 00h, 00h, 00h, 00h, 00h, 0D3h, 0EEh, 0Bh, 50h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 03h, 0FFh, 0FFh, 0FFh, 0FDh, 00h, 00h, 00h
            db 00h, 0FFh, 0FFh, 0F0h, 00h, 00h, 00h, 00h, 00h, 24h, 00h, 00h, 3Fh, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 0FFh, 0FFh, 0FFh, 0FEh, 00h, 00h, 00h
            db 00h, 3Fh, 0FFh, 0F0h, 00h, 00h, 00h, 00h, 00h, 00h, 0Ah, 00h, 08h, 80h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 3Fh, 0FFh, 0FFh, 0F0h, 00h, 00h, 00h
            db 00h, 7Fh, 0FFh, 0F0h, 10h, 00h, 00h, 00h, 00h, 00h, 00h, 1Fh, 8Ch, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 0Bh, 0FFh, 0FFh, 0F0h, 00h, 00h, 00h
            db 00h, 0FFh, 0FFh, 0E0h, 0F0h, 00h, 00h, 00h, 00h, 00h, 01h, 0FFh, 0DFh, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 03h, 0FFh, 0FFh, 0E0h, 00h, 00h, 00h
            db 00h, 3Fh, 0FFh, 41h, 0C0h, 00h, 00h, 00h, 00h, 00h, 5Fh, 0FFh, 0FFh, 0C0h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 03h, 0FFh, 0FCh, 00h, 00h, 00h, 00h
            db 00h, 3Fh, 0FFh, 00h, 80h, 00h, 00h, 00h, 00h, 00h, 0FFh, 0FFh, 0FFh, 0F0h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 03h, 0FFh, 0F8h, 00h, 00h, 00h, 00h
            db 00h, 0Fh, 0FCh, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 3Fh, 0FFh, 0FFh, 0F8h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 07h, 0FFh, 80h, 00h, 00h, 00h, 00h
            db 00h, 0Ah, 0A0h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 2Ah, 00h, 0BFh, 0E0h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 0Fh, 0F8h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 0Ah, 80h, 00h, 08h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 1Fh, 80h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 01h, 60h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 3Fh, 04h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 02h, 80h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 00h, 50h, 00h, 00h, 00h, 00h, 00h
            db 00h, 00h, 00h, 00h, 05h, 00h, 00h, 00h, 00h, 41h, 40h, 05h, 00h, 00h, 00h, 00h
            db 00h, 00h, 01h, 55h, 55h, 55h, 55h, 55h, 55h, 6Ah, 0A0h, 05h, 40h, 15h, 55h, 0FFh
            db 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 7Fh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0FFh, 0EAh, 80h
; Полуширина шара в клетках для верхних 15 строк
globe_width:
            db 5, 9, 11, 13, 14, 15, 16, 17, 18, 19, 19, 19, 20, 20, 20
; Границы колец трубы: квадрат радиуса / 4
ring_limits:
            dw 5, 18, 42, 74, 116, 166, 227, 296, 374, 462, 559, 666
            dw 781, 906, 1040, 1183, 1336, 1498, 1669, 1849, 2039, 2237, 2445, 2663
            dw 2889, 3125, 3370, 3624, 3888, 4160, 4442, 65535
; Глубина каждого кольца
ring_depths:
            db 255, 255, 255, 255, 226, 190, 164, 145, 129, 117, 106, 98, 90, 84, 78, 74
            db 69, 66, 62, 59, 56, 54, 52, 49, 47, 46, 44, 42, 41, 40, 38, 37
; Буквы титров и их столбцы, бит 0 сверху
glyph_codes:
            db "!,-.0123689:D", 60h, "abdegiklmnopqrstuvwxyz~", 0
glyph_columns:
            db 00h, 00h, 5Fh, 00h, 00h, 00h, 58h, 38h, 00h, 00h, 08h, 08h, 08h, 08h, 08h
            db 00h, 60h, 60h, 00h, 00h, 3Eh, 51h, 49h, 45h, 3Eh, 00h, 42h, 7Fh, 40h, 00h
            db 62h, 51h, 49h, 49h, 46h, 21h, 41h, 49h, 4Dh, 33h, 3Ch, 4Ah, 49h, 49h, 31h
            db 36h, 49h, 49h, 49h, 36h, 46h, 49h, 49h, 29h, 1Eh, 00h, 66h, 66h, 00h, 00h
            db 41h, 7Fh, 41h, 41h, 3Eh, 7Fh, 08h, 3Eh, 41h, 3Eh, 7Ch, 12h, 11h, 12h, 7Ch
            db 7Fh, 49h, 49h, 49h, 31h, 60h, 3Eh, 21h, 3Fh, 60h, 7Fh, 49h, 49h, 49h, 41h
            db 7Fh, 01h, 01h, 01h, 03h, 7Fh, 10h, 08h, 04h, 7Fh, 7Fh, 08h, 14h, 22h, 41h
            db 00h, 7Eh, 01h, 01h, 7Fh, 7Fh, 02h, 0Ch, 02h, 7Fh, 7Fh, 08h, 08h, 08h, 7Fh
            db 3Eh, 41h, 41h, 41h, 3Eh, 7Fh, 01h, 01h, 01h, 7Fh, 46h, 29h, 19h, 09h, 7Fh
            db 7Fh, 09h, 09h, 09h, 06h, 3Eh, 41h, 41h, 41h, 22h, 01h, 01h, 7Fh, 01h, 01h
            db 47h, 28h, 10h, 08h, 07h, 77h, 08h, 3Eh, 08h, 77h, 7Fh, 49h, 49h, 49h, 36h
            db 7Fh, 48h, 48h, 48h, 30h, 7Fh, 48h, 30h, 00h, 7Fh, 26h, 41h, 49h, 49h, 36h
            db 0Fh, 08h, 08h, 08h, 7Fh
; Титры: строка, 0; в конце 0FFh
crawl_text:
; КОГДА-ТО ДАВНО,
            db 1, "kogda-to dawno,", 0
; В ДАЛЕКОМ 1986-М
            db 0, "w dalekom 1986-m", 0
            db 8, 0
; ЛЮДИ САМИ ПАЯЛИ
            db 1, "l`di sami paqli", 0
; КОМПЬЮТЕР РК-86.
            db 0, "kompx`ter rk-86.", 0
            db 8, 0
; В НЕМ НЕТ
            db 4, "w nem net", 0
; ВИДЕОКАРТЫ, НЕТ
            db 1, "wideokarty, net", 0
; УМНОЖЕНИЯ, НЕТ
            db 1, "umnoveniq, net", 0
; ДАЖЕ ТОЧЕК:
            db 3, "dave to~ek:", 0
; ТОЛЬКО БУКВЫ.
            db 2, "tolxko bukwy.", 0
            db 8, 0
; НО В 32 КБ
            db 3, "no w 32 kb", 0
; ВЛЕЗЛИ ПЛАНЕТА,
            db 1, "wlezli planeta,", 0
; МЯЧ И ДАЖЕ
            db 3, "mq~ i dave", 0
; МОНСТРЫ.
            db 4, "monstry.", 0
            db 8, 0
; АВТОР:
            db 5, "awtor:", 0
; А. ДЕМИН, 2026
            db 1, "a. demin, 2026", 0
            db 8, 0
; ДА ПРЕБУДЕТ
            db 3, "da prebudet", 0
; С ВАМИ 3D!
            db 3, "s wami 3D!", 0
            db 0FFh

; Строки. Русские буквы в КОИ-7 стоят на месте строчных латинских.
; ПОИСК 3D-УСКОРИТЕЛЯ...
text_boot:  db 1Fh, 0Dh, 0Ah, "poisk 3D-uskoritelq...", 0
; НЕ НАЙДЕН. НУ И ЛАДНО, ПОСЧИТАЕМ САМИ.
text_boot_2: db " ne najden.", 0Dh, 0Ah, 0Dh, 0Ah, "nu i ladno, pos~itaem sami.", 0
text_logo:  db 16, "nastoq}ee 3D na processore bez umnoveniq", 0
text_ico:   db 21, "ikosa|dr: 20 granej i odna lampa", 0
text_ship:  db 26, "wsem pilotam |lity: priwet", 0

; УРОВЕНЬ 1
text_level: db 34, "urowenx 1", 0
; ТРАССИРОВКА ЛУЧЕЙ, ТЕКСТУРЫ, МОНСТРЫ
text_level_2: db 21, "trassirowka lu~ej, tekstury, monstry", 0
; ЗДОРОВЬЕ
text_health: db 9, "zdorowxe", 0
text_hundred: db 11, "100%", 0
; ПАТРОНЫ
text_ammo:  db 21, "patrony", 0
; ФРАГИ
text_frags: db 50, "fragi", 0
; СТРЕЛКИ, ПРОБЕЛ: ИГРАЙ САМ
text_keys:  db 9, "strelki, probel: igraj sam", 0
number_text: db 0, 0, 0, 0

; МЯЧ: ПРИВЕТ АМИГЕ ИЗ 1984 ГОДА
text_ball:  db 23, "mq~: priwet amige iz 1984 goda", 0

; ТРУБА: 1 КБ ТЕКСТУРЫ НА 2652 КЛЕТКИ
text_tunnel: db 22, "truba: 1 kb tekstury na 2652 kletki", 0

; ЗЕМЛЯ: ТЕКСТУРА НА ШАРЕ, И ЛУНА
text_globe: db 23, "zemlq: tekstura na {are, i luna", 0

; Рабочие переменные за таблицами сцен, в файле они не занимают места
texel       equ 7F80h
seen        equ 7F91h
monsters    equ 7F9Bh
poly        equ 7FAFh
front         equ 7FC4h
back          equ 7FC6h
saved_sp      equ 7FC8h
row_page      equ 7FCAh
scene         equ 7FCBh
step          equ 7FCCh
walk_mode     equ 7FCDh
mesh          equ 7FCEh
target_dots   equ 7FD0h
; под стеком
turn_x        equ 5F00h
turn_y        equ 5F01h
zoom          equ 5F02h
center_x      equ 5F03h
center_y      equ 5F04h
mat_xx        equ 5F05h
mat_xy        equ 5F06h
mat_xz        equ 5F07h
mat_yx        equ 5F08h
mat_yy        equ 5F09h
mat_yz        equ 5F0Ah
mat_zx        equ 5F0Bh
mat_zy        equ 5F0Ch
mat_zz        equ 5F0Dh
light         equ 5F0Eh
vert_src      equ 5F11h
vert_left     equ 5F13h
vert_no       equ 5F14h
vert_x        equ 5F15h
vert_y        equ 5F16h
vert_z        equ 5F17h
vert_zoom     equ 5F18h
star_speed    equ 5F1Ah
star_y        equ 5F1Bh
t_place       equ 5F1Ch
face_left     equ 5F1Dh
face_ptr      equ 5F1Eh
face_free     equ 5F20h
normal_z      equ 5F21h
poly_top      equ 5F22h
poly_rows     equ 5F23h
fill_row      equ 5F24h
edge_dy       equ 5F26h
steps_ptr     equ 5F27h
info_ptr      equ 5F29h
half          equ 5F2Bh
cells         equ 5F2Ch
skip_dots     equ 5F2Dh
player_x      equ 5F2Eh
player_y      equ 5F30h
player_a      equ 5F32h
next_place    equ 5F33h
script        equ 5F35h
script_turn   equ 5F37h
script_speed  equ 5F38h
script_left   equ 5F39h
by_hand       equ 5F3Ah
keys          equ 5F3Bh
recoil        equ 5F3Ch
ammo          equ 5F3Dh
frags         equ 5F3Eh
left_angle    equ 5F3Fh
column        equ 5F41h
wall_key      equ 5F42h
sign_x        equ 5F44h
sign_y        equ 5F45h
ray_sin       equ 5F46h
ray_cos       equ 5F47h
ray_sign      equ 5F48h
ray_from      equ 5F49h
ray_mirror    equ 5F4Ah
aim_sin       equ 5F4Bh
aim_cos       equ 5F4Dh
rel_x         equ 5F4Fh
rel_y         equ 5F51h
target        equ 5F53h
seen_height   equ 5F55h
seen_column   equ 5F56h
seen_state    equ 5F57h
sprite_page   equ 5F59h
sprite_size   equ 5F5Ah
sprite_width  equ 5F5Bh
sprite_cells  equ 5F5Ch
sprite_du     equ 5F5Dh
sprite_dv     equ 5F5Fh
sprite_u      equ 5F61h
sprite_row    equ 5F63h
sprite_x      equ 5F65h
picture_width equ 5F66h
t_row         equ 5F67h
t_ring        equ 5F68h
t_side        equ 5F69h
t_twist       equ 5F6Bh
t_right_low   equ 5F6Ch
t_left_low    equ 5F6Eh
t_right_high  equ 5F70h
t_left_high   equ 5F72h
globe_previous equ 5F74h
globe_row     equ 5F75h
globe_angle   equ 5F76h
moon_depth    equ 5F77h
crawl_ptr     equ 5F78h
crawl_line    equ 5F7Ah
crawl_shift   equ 5F7Bh
crawl_tail    equ 5F7Ch
c_free        equ 5F7Dh
c_row         equ 5F7Fh
f_list        equ 7FB9h
f_shift       equ 7FBBh
f_row         equ 7FBDh
f_colour      equ 7FBEh
floor_side    equ 7FBFh
ball_x        equ 7FC0h
ball_y        equ 7FC1h
turn_z        equ 7FC2h

seed:       dw 0ACE1h
program_end:
scratch     equ (program_end + 255) & 0FF00h
