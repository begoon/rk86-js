; ИНТРО для Радио-86РК (32 КБ, монитор mon32), цветная версия intro.asm.
;
; Схемы подключения цвета у РК разные, поэтому программа собирается трижды:
;   1  Толкалин   intro-tolkalin.rk
;   2  Акименко   intro-akimenko.rk
;   3  Апогей     intro-apogey.rk
scheme      equ 1
;
; Сцены:
;   0. Заставка:  знаменитый экран «Радио-86», один раз при запуске;
;                 постоит и разлетится на осколки.
;   1. Обман:     «монитор» печатает дамп, и буквы осыпаются с экрана.
;   2. Сборка:    точки слетаются из-за краёв экрана в надпись РАДИО-86РК,
;                 вспышка, грохот, экран трясётся.
;   3. Переворот: вывеска вращается вокруг горизонтальной оси, на каждом
;                 обороте меняется слово. В конце логотип взрывается.
;   4. Звёзды:    полёт сквозь звёзды, слово вырастает из глубины.
;   5. Фигуры:    куб превращается в пирамиду, пирамида в октаэдр.
;   6. Волна:     бегущая строка крупными буквами идёт по синусоиде.
;   7. Ротозум:   поле из букв РК вращается и меняет масштаб.
;   8. Финал:     титры над огнём.
;   9. Техника:   страница о том, как это сделано, на 10 секунд, и снова
;                 сборка.
; Любая клавиша: выход в монитор.
;
; Графика: символы 00h-17h знакогенератора рисуют четверти клетки, и код
; символа совпадает с маской четвертей:
;     01h | 02h
;     ----+----
;     10h | 04h
; Точка ставится одной командой ORA M. Весь экран: 156x72 точки.
;
; Монитор выводит строки по 10 линий, и между символами высотой 8 линий
; остаются щели. Здесь ВГ75 перепрограммирован на 36 строк по 8 линий и 3
; строки обратного хода: 312 линий, те же 50 кадров в секунду.
;
; Кадр рисуется в невидимом буфере. По биту IR ВГ75 (начало обратного хода)
; начальный адрес ПДП переключается на этот буфер, поэтому разрывов нет.
;
; Звук: вывод INTE процессора (EI/DI), прерываний в РК нет.

vg75_data   equ 0C000h
vg75_cmd    equ 0C001h
dma_addr    equ 0E004h
dma_count   equ 0E005h
dma_mode    equ 0E008h
kbd_cols    equ 8000h
kbd_rows    equ 8001h
putc        equ 0F809h
put_hex     equ 0F815h
puts        equ 0F818h
init_video  equ 0F82Dh
prompt      equ 0F86Ch
mon_screen  equ 76D0h
mon_row     equ 78
mon_len     equ 30 * mon_row

columns     equ 78
row_len     equ columns + 1             ; перед клетками строки её код цвета
screen_rows equ 36
screen_len  equ screen_rows * row_len
dots_x      equ columns * 2
dots_y      equ screen_rows * 2
guard       equ 160                     ; запас по краям буфера для тряски
buf_b       equ 7600h - guard - screen_len
buf_a       equ buf_b - guard - screen_len
buf_low     equ buf_a - guard
buf_delta   equ buf_b - buf_a
stack       equ buf_low

; Таблицы и данные, которые программа строит при запуске.
row_tab     equ 2400h   ; 4 страницы: мл. и ст. байты адресов строк A, затем B
mask_tab    equ 7800h   ; 2 страницы: маска точки по x для чётных и нечётных y
blit        equ 7A00h   ; развёрнутый цикл вывода строки вывески
colours     equ 7C00h   ; цвета строк: два одинаковых круга по 36
words       equ 2800h   ; 4 слова по 1024 байта
particles   equ 3800h   ; по 8 байт: -vx, x, -vy, y (всё 8.8)
scratch     equ 3A00h   ; 8 Кбайт, каждая сцена занимает их по-своему
sin_tab     equ 5C00h   ; sin(i * 2pi / 256) * 127

; Вывеска: 64x14 клеток, 128x28 точек.
sign_col    equ 7
sign_row    equ 11
sign_rows   equ 14
sign_h      equ sign_rows * 2
text_row    equ 29
caption_row equ 32

steps       equ 48                      ; шагов в полёте точек
gravity     equ 8                       ; 1/256 точки за шаг в квадрате
fall        equ gravity * steps * (steps - 1) / 2

            org 0
            section intro

start:
            lxi sp, stack
            lxi h, 4000h | (mon_len - 1)
            shld dma_last           ; пока показывается экран монитора
            call release_key
            call scene_splash
            call scene_fake
            ; очистить оба буфера вместе с запасом по краям
            lxi h, buf_low
            lxi b, 7600h - buf_low
            call zero
            call build_tables
            call build_words
            call build_sin
            ; коды цвета в запасе над буферами: их видно при тряске
            mvi a, 80h
            sta buf_a - 1 - row_len
            sta buf_a - 1 - 2 * row_len
            sta buf_b - 1 - row_len
            sta buf_b - 1 - 2 * row_len
            lxi h, colours_rainbow
            call set_colours

            lxi h, buf_b
            shld front
            lxi h, buf_a
            shld back
            mvi a, HIGH(row_tab)
            sta plot_page + 1
            call setup_video
            call present

main_loop:
            lxi h, colours_rainbow
            call set_colours
            call scene_build
            lxi h, text_logo
            call type_text
            mvi b, 45
            call glow

            mvi a, 1
            lxi h, text_hello
            call show_word
            mvi a, 2
            lxi h, text_this
            call show_word
            mvi a, 3
            lxi h, text_intro
            call show_word
            xra a
            lxi h, text_again
            call show_word

            call scene_explode
            call scene_stars
            call scene_solids
            call scene_wave
            call scene_roto
            call scene_final
            call scene_tech
            jmp main_loop

; Перевернуть вывеску на слово A, напечатать под ней текст HL, подождать.
show_word:
            sta next_word
            push h
            call clear_text
            call flip_sign
            pop h
            call type_text
            mvi b, 30
; Ждёт B раз по два кадра, цвета в это время бегут по строкам.
glow:
            call sync1
            call sync1
            lhld front
            call paint
            lhld front              ; подпись всегда белая
            lxi d, text_row * row_len - 1
            dad d
            mvi m, white
            dcr b
            jnz glow
            ret

; ---------------------------------------------------------------- сцены ---

; Точки слетаются в логотип. Это взрыв, проигранный назад: сначала
; make_particles считает, где точки окажутся через steps шагов.
scene_build:
            call make_particles
            mvi a, steps
            sta step
@loop:
            ; ускорение этого шага: -gravity * (step - 1)
            lda step
            dcr a
            call gravity_at
            call negate
            shld plot_gravity + 1
            call draw_particles
            lda step
            call blip               ; тон растёт к моменту сборки
            call present
            lxi h, step
            dcr m
            jnz @loop

            ; вспышка на два кадра
            lxi h, 1717h
            call fill_back
            call present
            xra a
            sta reverse
            call set_word
            mvi a, 14
            sta height
            lxi h, 0
            call fill_back
            call draw_sign
            call present

            ; тряска: сдвигается только адрес ПДП
            lxi h, shake_tab
@shake:
            mov e, m
            inx h
            mov d, m
            inx h
            push h
            push d
            call sync1
            pop d
            lhld front
            dad d
            dcx h
            call set_base
            pop h
            mov a, m                ; длина шума, 0 в конце таблицы
            inx h
            push h
            mov b, a
            ora a
            cnz noise
            pop h
            dcx h
            mov a, m
            inx h
            ora a
            jnz @shake

            lxi h, 0
            jmp fill_back

; Сдвиг на строку: row_len. Вправо на k клеток: -k, влево: k + 1 (код
; цвета первой строки остаётся за началом экрана).
shake_tab:
            dw 2 * row_len
            db 90
            dw -2 * row_len & 0FFFFh
            db 85
            dw row_len + 3
            db 80
            dw -(row_len + 2) & 0FFFFh
            db 70
            dw row_len
            db 60
            dw -row_len & 0FFFFh
            db 50
            dw row_len - 1
            db 40
            dw -1 & 0FFFFh
            db 30
            dw 2
            db 20
            dw -1 & 0FFFFh
            db 10
            dw 0
            db 0

; Логотип разлетается: те же точки, скорости с обратным знаком.
scene_explode:
            call clear_text
            call negate_speeds
            mvi b, 120
            call noise
            xra a
            sta step
@loop:
            lda step
            call gravity_at
            shld plot_gravity + 1
            call draw_particles
            lda step
            call blip
            call present
            lxi h, step
            inr m
            mov a, m
            cpi steps
            jnz @loop
            ; погасить последние точки
            lxi h, 0
            call fill_back
            call present
            lxi h, 0
            jmp fill_back

; Один оборот вывески (32 шага). На 3/4 оборота, когда вывеска повёрнута
; ребром, слово меняется на next_word.
flip_sign:
            mvi a, 1
            sta angle
@loop:
            lda angle
            cpi 24
            jnz @same
            lda next_word
            call set_word
@same:
            ; от 1/4 до 3/4 оборота видна обратная сторона
            lda angle
            sui 9
            cpi 15
            mvi a, 0
            jnc @front
            inr a
@front:
            sta reverse

            ; height = полная высота слова * |cos(angle)|
            lda angle
            ani 1Fh
            mov e, a
            mvi d, 0
            lxi h, cos_tab
            dad d
            mov c, m                ; |cos| * 255
            lda word
            mov e, a
            lxi h, word_heights
            dad d
            mov b, m
            mov e, c
            lxi h, 128
@mul:
            dad d
            dcr b
            jnz @mul
            mov a, h
            ora a
            jnz @visible
            inr a                   ; ребром вывеска видна как линия
@visible:
            sta height
            lxi h, 0
            call fill_back
            call draw_sign

            ; щелчок на каждом ребре
            lda angle
            ani 0Fh
            cpi 8
            cz click
            call present
            lxi h, angle
            inr m
            mov a, m
            cpi 33
            jnz @loop
            ret

; |cos| * 255 для 32 шагов оборота
cos_tab:    db 255, 250, 236, 212, 180, 142, 98, 50
            db 0, 50, 98, 142, 180, 212, 236, 250
            db 255, 250, 236, 212, 180, 142, 98, 50
            db 0, 50, 98, 142, 180, 212, 236, 250

; ------------------------------------------------------ 0. заставка ---

; Знаменитая заставка «Радио-86» на обычном экране монитора. Потом экран
; разлетается на осколки по два символа. Осколок: 10 байт: vx, x, vy, y
; (клетки, 8.8) и два символа. Кадры рисуются по очереди в видеопамяти
; монитора и в splash_buf.
shards      equ scratch
splash_buf  equ 5000h
splash_steps equ 32

scene_splash:
            mvi a, 0A0h             ; разрешить бит IR
            sta vg75_cmd
            call hide_cursor
            lxi h, mon_screen
            shld front
            lxi d, row_tab + 200h
            call splash_rows
            lxi h, splash_buf
            shld back
            lxi d, row_tab
            call splash_rows
            mvi a, HIGH(row_tab)
            sta plot_page + 1
            lxi h, mon_screen + mon_len
            lxi d, 0
            call splash_fill

            ; крупные буквы: бит на клетку
            lxi h, splash_big
            lxi d, mon_screen + 5 * mon_row + 16
@row:
            mvi c, 6
@byte:
            mvi b, 8
            mov a, m
            inx h
@bit:
            add a
            jnc @blank
            push psw
            mvi a, 17h
            stax d
            pop psw
@blank:
            inx d
            dcr b
            jnz @bit
            dcr c
            jnz @byte
            push h
            lxi h, mon_row - 48
            dad d
            xchg
            pop h
            mov a, l
            cpi LOW(splash_text)
            jnz @row
@text:
            mov e, m
            inx h
            mov d, m
            inx h
            mov a, d
            ora a
            jz @bars
@char:
            mov a, m
            inx h
            ora a
            jz @text
            stax d
            inx d
            jmp @char
@bars:
            lxi h, mon_screen + 12 * mon_row + 9
            call splash_bar
            lxi h, mon_screen + 24 * mon_row + 9
            call splash_bar

            ; осколки; скорость растёт с расстоянием от центра экрана
            lxi h, mon_screen
            lxi d, shards
            lxi b, 0                ; B = строка, C = колонка
@cell:
            mov a, m
            ora a
            jz @next
            push h
            mov a, c
            sui mon_row / 2
            call splash_speed
            mov h, c
            call splash_middle
            mov a, b
            sui 14
            call splash_speed
            mov h, b
            call splash_middle
            pop h
            mov a, m
            stax d
            inx d
            inx h
            inr c
            mov a, m
            stax d
            inx d
@next:
            inx h
            inr c
            mov a, c
            cpi mon_row
            jc @cell
            mvi c, 0
            inr b
            mov a, b
            cpi 30
            jnz @cell
            mvi a, 80h              ; признак конца: скорость 8080h
            stax d
            inx d
            stax d

            mvi b, 150
            call hold

            ; вспышка и взрыв
            lxi d, 1717h
            call splash_clear
            call show
            mvi b, 150
            call noise
            xra a
            sta step
@loop:
            lda step                ; ускорение
            add a
            mov l, a
            mvi h, 0
            dad h
            dad h
            dad h
            shld splash_gravity + 1
            lxi d, 0
            call splash_clear
            call draw_shards
            mvi a, splash_steps + 8 ; грохот затихает
            lxi h, step
            sub m
            mov b, a
            call noise
            call show
            lxi h, step
            inr m
            mov a, m
            cpi splash_steps
            jnz @loop

            ; всего показов чётное число: на экране снова память монитора
            lxi d, 0
            call splash_clear
            call show
            lxi h, 0ACE1h           ; остальные сцены от заставки не зависят
            shld seed
            ret

; Таблица адресов 30 строк экрана HL в страницах D (мл. байты) и D + 1.
splash_rows:
            mvi b, 30
@row:
            mov a, l
            stax d
            inr d
            mov a, h
            stax d
            dcr d
            inr e
            push d
            lxi d, mon_row
            dad d
            pop d
            dcr b
            jnz @row
            ret

splash_bar:
            mvi b, 61
@cell:
            mvi m, 03h
            inx h
            dcr b
            jnz @cell
            ret

; Записать по адресу DE скорость A / 8 клетки за шаг плюс случайную
; добавку до половины клетки.
splash_speed:
            push d
            mov l, a
            add a
            sbb a
            mov h, a
            dad h
            dad h
            dad h
            dad h
            dad h
            xchg
            call random
            mov l, h
            mov a, h
            add a
            sbb a
            mov h, a
            dad d
            pop d
            jmp splash_store
; Записать координату: середина клетки H.
splash_middle:
            mvi l, 80h
splash_store:
            mov a, l
            stax d
            inx d
            mov a, h
            stax d
            inx d
            ret

; Заполнить невидимый экран парой байтов DE.
splash_clear:
            lhld back
            lxi b, mon_len
            dad b
splash_fill:
            mvi a, mon_len / 2 / 18
            jmp fill_area

; Сдвинуть осколки на шаг и нарисовать их, как draw_particles.
draw_shards:
            lda plot_page + 1
            sta splash_page + 1
            lxi h, 0
            dad sp
            shld saved_sp
            lxi sp, shards
shard_loop:
            pop d                   ; x += vx
            mov a, d
            cpi 80h
            jz plot_done
            pop h
            dad d
            push h
            inx sp
            inx sp
            mov a, h
            pop d                   ; y += vy + ускорение
            pop h
            dad d
splash_gravity: lxi d, 0
            dad d
            push h
            inx sp
            inx sp
            pop b                   ; два символа
            cpi mon_row - 1
            jnc shard_loop
            mov e, a
            mov a, h
            cpi 30
            jnc shard_loop
            mov l, a
splash_page: mvi h, 0
            mov a, m
            add e
            mov e, a
            inr h
            mov a, m
            aci 0
            mov d, a
            mov a, c
            stax d
            mov a, b
            ora a
            jz shard_loop
            inx d
            stax d
            jmp shard_loop

hide_cursor:
            mvi a, 80h
            sta vg75_cmd
            mvi a, 0FFh
            sta vg75_data
            sta vg75_data
            ret

; --------------------------------------------------------- 1. обман ---

; Экран монитора: заголовок, «набранная» команда D и настоящий дамп начала
; программы. Потом все символы осыпаются, нижние строки первыми.
drops       equ particles   ; по 6 байт: адрес, символ, задержка, доля, скорость

scene_fake:
            mvi a, 0A0h             ; разрешить бит IR
            sta vg75_cmd
            lxi h, fake_title
            call puts
            mvi b, 40
            call hold
            lxi h, fake_dump
@type:
            mov a, m
            ora a
            jz @dump
            mov c, a
            inx h
            push h
            call putc
            call click
            call random
            mov a, h
            ani 7
            adi 5
            mov b, a
            call hold
            pop h
            jmp @type
@dump:
            lxi h, 0
@line:
            push h
            mvi c, 0Dh
            call putc
            mvi c, 0Ah
            call putc
            pop h
            push h
            mov a, h
            call put_hex
            pop h
            push h
            mov a, l
            call put_hex
            pop h
@byte:
            push h
            mvi c, ' '
            call putc
            pop h
            push h
            mov a, m
            call put_hex
            pop h
            inx h
            mov a, l
            ani 0Fh
            jnz @byte
            push h
            call sync1
            pop h
            mov a, l
            cpi 60h
            jnz @line
            lxi h, fake_prompt
            call puts
            mvi b, 60
            call hold

            call hide_cursor

            ; собрать видимые символы с конца экрана
            lxi h, mon_screen + mon_len - 1
            lxi d, drops
            xra a
            sta drop_count
            mvi b, 30               ; номер строки + 1
@row:
            mvi c, mon_row
@cell:
            mov a, m
            cpi 21h
            jc @skip
            cpi 80h
            jnc @skip
            push b
            mov c, a
            mov a, l
            stax d
            inx d
            mov a, h
            stax d
            inx d
            mov a, c
            stax d
            inx d
            ; задержка: 3 кадра на строку плюс случайная
            mvi a, 13
            sub b
            jnc @below
            xra a
@below:
            mov c, a
            add a
            add c
            mov c, a
            push h
            call random
            mov a, h
            pop h
            ani 0Fh
            add c
            inr a
            stax d
            inx d
            xra a
            stax d
            inx d
            mvi a, 20
            stax d
            inx d
            lda drop_count
            inr a
            sta drop_count
            pop b
            cpi 250
            jnc @full
@skip:
            dcx h
            dcr c
            jnz @cell
            dcr b
            jnz @row
@full:
            lda drop_count
            sta drop_total + 1

fall_step:
            call sync2
            lxi h, drops
drop_total: mvi b, 0
            mvi c, 0                ; сколько ещё не упало
@drop:
            push h
            mov e, m
            inx h
            mov d, m
            inx h
            inx h
            mov a, m
            ora a
            jz @moving
            inr a                   ; 0FFh: уже упал
            jz @next
            dcr m
            inr c
            jmp @next
@moving:
            inr c
            inx h
            inx h
            mov a, m                ; скорость растёт до строки за шаг
            adi 9
            jnc @speed
            mvi a, 0FFh
@speed:
            mov m, a
            dcx h
            add m
            mov m, a
            jnc @next
            ; на строку вниз
            xra a
            stax d
            mov a, e
            adi mon_row
            mov e, a
            mov a, d
            aci 0
            mov d, a
            mvi a, LOW(mon_screen + mon_len - 1)
            sub e
            mvi a, HIGH(mon_screen + mon_len - 1)
            sbb d
            jc @fallen
            dcx h
            dcx h
            mov a, m
            stax d
            dcx h
            mov m, d
            dcx h
            mov m, e
            jmp @next
@fallen:
            dcx h
            mvi m, 0FFh
            push b
            mvi a, 30
            call blip
            pop b
@next:
            pop h
            lxi d, 6
            dad d
            dcr b
            jnz @drop
            mov a, c
            ora a
            jnz fall_step
            ret

; --------------------------------------------------------- 4. звёзды ---

; Координаты звезды считаются от центра экрана и за шаг растут на 1/16:
; так летят к зрителю точки, мимо которых движется камера. Приращение
; берётся из таблицы по старшему байту координаты.
stars       equ particles               ; по 4 байта: x, y (8.8)
star_count  equ 48
zoom_images equ scratch                 ; 8 картинок слова по 1024 байта
star_inc    equ scratch + 2000h         ; 2 страницы: мл. и ст. байты
zoom_text   equ star_inc + 200h - 80    ; столбцы слова ПОЕХАЛИ
go_width    equ 7 * 6 - 1
go_height   equ 21

scene_stars:
            lxi h, colours_stars
            call set_colours
            call build_zoom
            ; таблица приращений: h * 16 + 8
            lxi h, star_inc
@inc:
            mov a, l
            rlc
            rlc
            rlc
            rlc
            mov b, a
            ani 0F0h
            ori 8
            mov m, a
            mov a, l
            ora a
            mov a, b
            jm @minus
            ani 0Fh
            jmp @high
@minus:
            ori 0F0h
@high:
            inr h
            mov m, a
            dcr h
            inr l
            jnz @inc

            ; все звёзды вначале за краем: первый же шаг расставит их
            lxi h, stars
            mvi b, star_count
@far:
            mvi m, 0
            inx h
            mvi m, 78
            inx h
            mvi m, 0
            inx h
            mvi m, 0
            inx h
            dcr b
            jnz @far
            inx h
            mvi m, 80h              ; признак конца

            xra a
            sta reverse
            sta step
@loop:
            lxi h, 0
            call fill_back
            ; шаги 0-49 только звёзды, 50-65 слово растёт, до 129 стоит,
            ; потом схлопывается, и ещё немного звёзд
            lda step
            sui 50
            jc @plain
            cpi 16
            jnc @grown
            mov e, a
            ora a
            rar
            add a
            add a
            adi HIGH(zoom_images)
            sta image
            mvi d, 0
            lxi h, zoom_heights
            dad d
            mov a, m
            jmp @sign
@grown:
            cpi 80
            mvi c, go_height
            jc @still
            sui 80
            add a
            mov b, a
            mvi a, go_height
            sub b
            jc @plain
            jz @plain
            mov c, a
@still:
            mvi a, HIGH(zoom_images) + 7 * 4
            sta image
            mov a, c
@sign:
            sta height
            call draw_sign
            lda step
            cpi 66
            jnc @plain
            mvi c, 72               ; тон растёт вместе со словом
            mov a, c
            lxi h, step
            sub m
            call blip
@plain:
            call draw_stars
            call present
            lxi h, step
            inr m
            mov a, m
            cpi 165
            jnz @loop
            jmp clear_both

zoom_heights: db 2, 2, 3, 3, 4, 5, 6, 7, 8, 10, 12, 13, 15, 17, 19, 21
; 256 / масштаб для 8 картинок: от 0.35 до 3 точек на точку шрифта
zoom_steps: dw 731, 512, 341, 256, 183, 135, 107, 85

draw_stars:
            lda plot_page + 1
            sta star_page + 1
            lxi h, 0
            dad sp
            shld saved_sp
            lxi sp, stars
star_loop:
            pop h
            mov a, h
            cpi 80h
            jz plot_done
            mov e, h
            mvi d, HIGH(star_inc)
            ldax d
            mov c, a
            inr d
            ldax d
            mov b, a
            dad b
            push h
            inx sp
            inx sp
            mov a, h
            adi dots_x / 2
            cpi dots_x
            jnc star_lost_x
            sta star_x
            pop h
            mov e, h
            mvi d, HIGH(star_inc)
            ldax d
            mov c, a
            inr d
            ldax d
            mov b, a
            dad b
            push h
            inx sp
            inx sp
            mov a, h
            adi dots_y / 2
            cpi dots_y
            jnc star_lost_y
            mov d, a
            mov l, a
star_page:  mvi h, 0
            mov a, m
            inr h
            mov h, m
            mov l, a
            lda star_x
            mov e, a
            ora a
            rar
            mov c, a
            mvi b, 0
            dad b
            mov a, d
            ani 1
            adi HIGH(mask_tab)
            mov d, a
            ldax d
            ora m
            mov m, a
            jmp star_loop

; Звезда улетела за край: новая рядом с центром. Стек занят, поэтому
; случайное число считается на месте.
star_lost_x:
            inx sp
            inx sp
star_lost_y:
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
            mov a, l                ; y от -16 до 15
            ral
            mov a, l
            rar
            mov b, a
            ral
            mov a, b
            rar
            mov b, a
            ral
            mov a, b
            rar
            mov d, a
            mov e, h
            push d
            mov a, h                ; x от -32 до 31
            ral
            mov a, h
            rar
            mov b, a
            ral
            mov a, b
            rar
            mov d, a
            mov e, l
            push d
            inx sp
            inx sp
            inx sp
            inx sp
            jmp star_loop

; Восемь картинок слова ПОЕХАЛИ всё большей ширины, в формате вывески.
build_zoom:
            lxi h, zoom_images
            lxi b, 8 * 1024
            call zero
            lxi h, letters_go
            lxi d, zoom_text
            call text_columns
            xra a
            sta zoom_index
@image:
            lda zoom_index
            add a
            mov e, a
            mvi d, 0
            add a
            adi HIGH(zoom_images)
            sta image_page
            lxi h, zoom_steps
            dad d
            mov e, m
            inx h
            mov d, m
            xchg
            shld zoom_step
            ; начало: середина слова минус 64 шага
            dad h
            dad h
            dad h
            dad h
            dad h
            dad h
            call negate
            lxi d, go_width * 128
            dad d
            mvi e, 0                ; x
@column:
            mov a, h
            cpi go_width
            jnc @outside
            push h
            push d
            mov c, a
            mvi b, 0
            lxi h, zoom_text
            dad b
            mov c, m
            xra a
@row:
            sta image_row
            mov a, c
            rar
            mov c, a
            jnc @empty
            call image_dot
@empty:
            lda image_row
            inr a
            cpi 7
            jnz @row
            pop d
            pop h
@outside:
            push d
            xchg
            lhld zoom_step
            dad d
            pop d
            inr e
            mov a, e
            cpi 128
            jnz @column
            lxi h, zoom_index
            inr m
            mov a, m
            cpi 8
            jnz @image
            ret

; --------------------------------------------------------- 5. фигуры ---

; Все фигуры: три «кольца» по 4 вершины вокруг вертикальной оси. У куба
; среднее и нижнее кольца совпадают, у пирамиды верхнее стянуто в точку, у
; октаэдра в точки стянуты верхнее и нижнее. Фигура задаётся шестью
; числами (радиус и высота каждого кольца), и превращение сводится к
; плавному изменению этих чисел.
shape_none:     db 0, 0, 0, 0, 0, 0
shape_cube:     db 71, -50 & 0FFh, 71, 50, 71, 50
shape_pyramid:  db 0, -76 & 0FFh, 76, 40, 76, 40
shape_octa:     db 0, -80 & 0FFh, 80, 0, 0, 80

edges:
            db 0, 2, 2, 4, 4, 6, 6, 0               ; верхнее кольцо
            db 0, 8, 2, 10, 4, 12, 6, 14            ; от верхнего к среднему
            db 8, 10, 10, 12, 12, 14, 14, 8         ; среднее
edges_low:  db 8, 16, 10, 18, 12, 20, 14, 22        ; от среднего к нижнему
            db 16, 18, 18, 20, 20, 22, 22, 16       ; нижнее
            db 0FFh

scene_solids:
            lxi h, shape_none
            lxi d, shape
            call copy_shape
            xra a
            sta step
            mvi a, 20
            sta turn_x
            lxi h, colours_cube
            call set_colours
            lxi h, shape_cube
            lxi b, text_cube
            mvi a, 90
            call show_solid
            lxi h, colours_pyramid
            call set_colours
            lxi h, shape_pyramid
            lxi b, text_pyramid
            mvi a, 90
            call show_solid
            lxi h, colours_octa
            call set_colours
            lxi h, shape_octa
            lxi b, text_octa
            mvi a, 90
            call show_solid
            lxi h, shape_none
            lxi b, credit_none
            mvi a, 28
            call show_solid
            jmp clear_both

; Превращает фигуру в HL с подписью BC и крутит её A шагов.
show_solid:
            sta angle
            push b
            lxi d, target
            call copy_shape
            lxi h, buf_a + caption_row * row_len
            call zero_row
            lxi h, buf_b + caption_row * row_len
            call zero_row
            pop h
            call put_caption
            call click
@loop:
            call morph
            call transform
            call clear_solid
            call draw_edges
            call beat
            call present
            lxi h, turn_y
            mov a, m
            adi 4
            mov m, a
            inx h
            mov a, m
            adi 2
            mov m, a
            lxi h, step
            inr m
            lxi h, angle
            dcr m
            jnz @loop
            ret

copy_shape:
            mvi b, 6
@loop:
            mov a, m
            stax d
            inx h
            inx d
            dcr b
            jnz @loop
            ret

; Каждое из шести чисел приближается к цели, не больше чем на 4 за шаг.
morph:
            lxi h, shape
            lxi d, target
            mvi b, 6
@number:
            mvi c, 4
@unit:
            ldax d
            sub m
            jz @ready
            jp @up
            dcr m
            jmp @again
@up:
            inr m
@again:
            dcr c
            jnz @unit
@ready:
            inx h
            inx d
            dcr b
            jnz @number
            ret

; Поворот вокруг вертикальной оси на turn_y, наклон на turn_x, перспектива.
transform:
            lxi h, sin_tab
            lda turn_y
            mov l, a
            mov b, m
            adi 64
            mov l, a
            mov c, m
            mov a, b
            sta sin_y
            mov a, c
            sta cos_y
            lda turn_x
            mov l, a
            mov b, m
            adi 64
            mov l, a
            mov c, m
            mov a, b
            sta sin_x
            mov a, c
            sta cos_x
            lxi h, points
            shld point_ptr
            lxi h, shape
            call @ring
            call @ring
@ring:
            mov b, m                ; радиус
            inx h
            mov c, m                ; высота
            inx h
            push h
            mov a, b
            ora a
            jz @apex
            push b
            lda cos_y
            mov c, a
            call scale_sin
            sta ring_x
            pop b
            push b
            lda sin_y
            mov c, a
            call scale_sin
            sta ring_z
            pop b
            mov b, c
            push b
            lda cos_x
            mov c, a
            call scale_sin
            sta ring_h
            pop b
            lda sin_x
            mov c, a
            call scale_sin
            sta ring_d
            lxi h, ring_z
            mov b, m
            lda sin_x
            mov c, a
            call scale_sin
            sta ring_p
            lxi h, ring_x
            mov b, m
            lda sin_x
            mov c, a
            call scale_sin
            sta ring_q
            lxi h, ring_z
            mov b, m
            lda cos_x
            mov c, a
            call scale_sin
            sta ring_r
            lxi h, ring_x
            mov b, m
            lda cos_x
            mov c, a
            call scale_sin
            sta ring_s

            ; вершины через 90 градусов: (x, z), (-z, x), (-x, -z), (z, -x)
            lxi h, ring_p
            lda ring_x
            call @near
            lxi h, ring_q
            lda ring_z
            cma
            inr a
            call @near
            lxi h, ring_p
            lda ring_x
            cma
            inr a
            call @far
            lxi h, ring_q
            lda ring_z
            call @far
            pop h
            ret

; Кольцо, стянутое в точку на оси: одна вершина, повторённая 4 раза
@apex:
            mov b, c
            push b
            lda cos_x
            mov c, a
            call scale_sin
            sta ring_h
            pop b
            lda sin_x
            mov c, a
            call scale_sin
            mov d, a                ; z
            lda ring_h
            mov c, a
            mvi b, 0
            mov a, d
            call @project
            lhld point_ptr
            dcx h
            mov d, m
            dcx h
            mov e, m
            inx h
            inx h
            mvi b, 3
@repeat:
            mov m, e
            inx h
            mov m, d
            inx h
            dcr b
            jnz @repeat
            shld point_ptr
            pop h
            ret

; Вершина с x = A: y = h - [HL], z = d + [HL + 2]
@near:
            mov b, a
            lda ring_h
            sub m
            mov c, a
            inx h
            inx h
            lda ring_d
            add m
            jmp @project
; y = h + [HL], z = d - [HL + 2]
@far:
            mov b, a
            lda ring_h
            add m
            mov c, a
            inx h
            inx h
            lda ring_d
            sub m
; Проекция точки x = B, y = C, z = A
@project:
            adi 128
            rrc
            rrc
            ani 3Fh
            mov e, a
            mvi d, 0
            push b
            push d
            lxi h, zoom_x
            dad d
            mov c, m
            call multiply_unsigned
            mov a, h
            adi dots_x / 2
            lhld point_ptr
            mov m, a
            inx h
            shld point_ptr
            pop d
            pop b
            mov b, c
            lxi h, zoom_y
            dad d
            mov c, m
            call multiply_unsigned
            mov a, h
            adi 32
            lhld point_ptr
            mov m, a
            inx h
            shld point_ptr
            ret

; Стирает место фигуры: 31 строка по 44 клетки.
clear_solid:
            lxi h, 0
            dad sp
            shld saved_sp
            mvi a, 2
            call row_addr
            lxi d, 17 + 44
            dad d
            lxi d, row_len
            lxi b, 0
            mvi a, 31
@row:
            sphl
            push b / push b / push b / push b / push b / push b
            push b / push b / push b / push b / push b / push b
            push b / push b / push b / push b / push b / push b
            push b / push b / push b / push b
            dad d
            dcr a
            jnz @row
            lhld saved_sp
            sphl
            ret

draw_edges:
            ; среднее и нижнее кольца совпали? Тогда нижние рёбра лишние
            lhld shape + 2
            xchg
            lhld shape + 4
            mov a, l
            cmp e
            jnz @all
            mov a, h
            cmp d
            jnz @all
            lxi h, edges
            mvi b, (edges_low - edges) / 2
            jmp @edge
@all:
            lxi h, edges
            mvi b, (edges_low - edges) / 2 + 8
@edge:
            push b
            mov e, m
            inx h
            mov c, m
            inx h
            push h
            mvi d, 0
            mov b, d
            lxi h, points
            dad d
            mov e, m
            inx h
            mov d, m                ; E, D = x1, y1
            lxi h, points
            dad b
            mov a, m
            inx h
            mov h, m                ; A, H = x2, y2
            mov b, e
            mov c, d
            mov d, a
            mov e, h
            ; ребро, стянутое в точку, не рисуется
            mov a, b
            cmp d
            jnz @draw
            mov a, c
            cmp e
@draw:
            cnz line
            pop h
            pop b
            dcr b
            jnz @edge
            ret

; Отрезок от (B, C) до (D, E). Идём вдоль большей стороны, вдоль меньшей
; шаг делается по переполнению 8-битной суммы. Для каждой четверти клетки
; и каждого направления своя ветка с готовой маской.
line:
            mov a, d
            sub b
            jnc @right
            mov a, b                ; поменять концы, чтобы x рос
            mov b, d
            mov d, a
            mov a, c
            mov c, e
            mov e, a
            mov a, d
            sub b
@right:
            mov h, a                ; H = dx
            mov a, e
            sub c
            jc @up
            mov l, a                ; L = dy
            cmp h
            mvi a, 0
            jc @wide
            jz @wide
            mvi a, 16
            jmp @tall
@up:
            cma
            inr a
            mov l, a
            cmp h
            mvi a, 8
            jc @wide
            jz @wide
            mov b, d                ; крутой подъём: вниз от второго конца
            mov c, e
            mvi a, 24
@tall:
            mov d, h
            mov h, l
            mov l, d
@wide:
            ; B, C = начало, H = большая сторона, L = меньшая, A = ветка
            mov d, a
            mov a, c                ; + четверть клетки
            ani 1
            add a
            mov e, a
            mov a, b
            ani 1
            add e
            add a
            add d
            sta @entry + 1
            ; E = наклон: L * 256 / H
            mvi e, 0
            mov a, l
            cmp h
            jz @steep
            mvi l, 8
@divide:
            add a
            cmp h
            jc @zero
            sub h
@zero:
            mov d, a
            mov a, e
            ral
            mov e, a
            mov a, d
            dcr l
            jnz @divide
@steep:
            mov a, e
            cma
            mov e, a
            mov d, h
            inr d                   ; число точек
            push d
@entry:     mvi e, 0
            mvi d, 0
            lxi h, line_table
            dad d
            mov e, m
            inx h
            mov d, m
            push d                  ; адрес ветки
            mov a, c
            call row_addr
            mov a, b
            ora a
            rar
            mov c, a
            mvi b, 0
            dad b
            pop b
            pop d
            push b
            mvi b, 80h
            ret                     ; переход в ветку

line_table:
            dw line_rd_tl, line_rd_tr, line_rd_bl, line_rd_br
            dw line_ru_tl, line_ru_tr, line_ru_bl, line_ru_br
            dw line_dr_tl, line_dr_tr, line_dr_bl, line_dr_br
            dw line_dl_tl, line_dl_tr, line_dl_bl, line_dl_br

line_rd_tl:
            mvi a, 01h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_rd_tl_turn

line_rd_tr:
            mvi a, 02h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_rd_tr_turn
            inx h
            jmp line_rd_tl
line_rd_tl_turn:
            jmp line_rd_br
line_rd_tr_turn:
            inx h
            jmp line_rd_bl

line_rd_bl:
            mvi a, 10h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_rd_bl_turn

line_rd_br:
            mvi a, 04h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_rd_br_turn
            inx h
            jmp line_rd_bl
line_rd_bl_turn:
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            jmp line_rd_tr
line_rd_br_turn:
            inx h
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            jmp line_rd_tl

line_ru_tl:
            mvi a, 01h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_ru_tl_turn

line_ru_tr:
            mvi a, 02h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_ru_tr_turn
            inx h
            jmp line_ru_tl
line_ru_tl_turn:
            mov a, l
            sui row_len
            mov l, a
            jnc $+4
            dcr h
            jmp line_ru_br
line_ru_tr_turn:
            inx h
            mov a, l
            sui row_len
            mov l, a
            jnc $+4
            dcr h
            jmp line_ru_bl

line_ru_bl:
            mvi a, 10h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_ru_bl_turn

line_ru_br:
            mvi a, 04h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_ru_br_turn
            inx h
            jmp line_ru_bl
line_ru_bl_turn:
            jmp line_ru_tr
line_ru_br_turn:
            inx h
            jmp line_ru_tl

line_dr_tl:
            mvi a, 01h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_dr_tl_turn

line_dr_bl:
            mvi a, 10h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_dr_bl_turn
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            jmp line_dr_tl
line_dr_tl_turn:
            jmp line_dr_br
line_dr_bl_turn:
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            jmp line_dr_tr

line_dr_tr:
            mvi a, 02h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_dr_tr_turn

line_dr_br:
            mvi a, 04h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_dr_br_turn
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            jmp line_dr_tr
line_dr_tr_turn:
            inx h
            jmp line_dr_bl
line_dr_br_turn:
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            inx h
            jmp line_dr_tl

line_dl_tl:
            mvi a, 01h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_dl_tl_turn

line_dl_bl:
            mvi a, 10h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_dl_bl_turn
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            jmp line_dl_tl
line_dl_tl_turn:
            dcx h
            jmp line_dl_br
line_dl_bl_turn:
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            dcx h
            jmp line_dl_tr

line_dl_tr:
            mvi a, 02h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_dl_tr_turn

line_dl_br:
            mvi a, 04h
            ora m
            mov m, a
            dcr d
            rz
            mov a, b
            add e
            mov b, a
            jc line_dl_br_turn
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            jmp line_dl_tr
line_dl_tr_turn:
            jmp line_dl_bl
line_dl_br_turn:
            mov a, l
            adi row_len
            mov l, a
            jnc $+4
            inr h
            jmp line_dl_tl

; ---------------------------------------------------------- 6. волна ---

; Текст заранее развёрнут в столбцы, шаг прокрутки: одна клетка. Каждый
; столбец смещён по вертикали на свою точку синусоиды.
wave_tab    equ scratch                 ; 256 смещений по вертикали
wave_text   equ scratch + 100h
wave_top    equ 18
wave_height equ 24

scene_wave:
            lxi h, colours_rainbow
            call set_colours
            ; смещения: (sin + 128) * wave_height / 256 + wave_top
            lxi h, sin_tab
@table:
            push h
            mov a, m
            adi 128
            mov b, a
            mvi c, wave_height
            call umul
            mov a, h
            adi wave_top
            pop h
            mvi d, HIGH(wave_tab)
            mov e, l
            stax d
            inr l
            jnz @table

            lxi h, wave_text
            mvi b, columns
            call zero_b
            xchg
            lxi h, letters_wave
            call text_columns
            push d
            xchg
            mvi b, columns
            call zero_b
            pop d
            lxi h, -(wave_text) & 0FFFFh
            dad d
            shld wave_left + 1      ; сколько шагов
            lxi h, wave_text
            shld wave_ptr
            xra a
            sta step
wave_loop:
            lxi h, 0
            call fill_back
            lda plot_page + 1
            sta wave_page + 1
            lhld wave_ptr
            mvi c, 0                ; колонка экрана
wave_column:
            lda wave_phase
            adi 5
            sta wave_phase
            mov e, a
            mov a, m
            inx h
            ora a
            jz wave_next
            push h
            mov b, a
            mvi d, HIGH(wave_tab)
            ldax d
            mov e, a
            mov l, a
wave_page:  mvi h, 0
            mov a, m
            inr h
            mov h, m
            add c
            mov l, a
            jnc $+4
            inr h
            mov a, e
            rar
            lxi d, row_len
            mov a, b
            jc wave_odd
@even:
            ora a
            rar
            jnc $+5
            mvi m, 17h
            dad d
            jnz @even
            pop h
            jmp wave_next
wave_odd:
            ora a
@odd:
            rar
            jnc @blank
            mov b, a
            mov a, m
            ori 14h                 ; нижняя половина клетки
            mov m, a
            dad d
            mvi m, 03h              ; верхняя половина следующей
            mov a, b
            ora a
            jnz @odd
            pop h
            jmp wave_next
@blank:
            dad d
            ora a
            jnz @odd
            pop h
wave_next:
            inr c
            mov a, c
            cpi columns
            jnz wave_column
            ; волна бежит навстречу тексту
            lda wave_phase
            sui (columns * 5 - 4) & 0FFh
            sta wave_phase
            call beat
            call present
            lxi h, step
            inr m
            lhld wave_ptr
            inx h
            shld wave_ptr
wave_left:  lxi h, 0
            dcx h
            shld wave_left + 1
            mov a, h
            ora l
            jnz wave_loop
            jmp clear_both

; -------------------------------------------------------- 7. ротозум ---

; Текстура 16x16 лежит в одной странице, точка (u, v) по индексу u + 16v,
; а перенос из u в v только сдвигает соседнюю плитку. Поэтому индекс можно
; считать одним 8-битным сложением: смещение клетки внутри строки (одно и
; то же для всех строк) плюс начало строки. Четыре точки каждой клетки
; заранее сведены в таблицу roto_cells, так что клетка стоит одно чтение.
roto_left   equ scratch                 ; текстура: маска 11h (левые точки)
roto_right  equ scratch + 100h          ; маска 06h (правые точки)
roto_pairs  equ scratch + 200h
roto_cells  equ scratch + 300h
roto_code   equ scratch + 400h          ; развёрнутый цикл строки
roto_steps  equ 110
roto_height equ screen_rows - 2

scene_roto:
            lxi h, colours_roto
            call set_colours
            ; буквы РК и 86 в текстуру
            lxi h, roto_left
            lxi b, 200h
            call zero
            mvi a, 'r'
            lxi d, roto_left + 16 + 2
            call roto_letter
            mvi a, 'k'
            lxi d, roto_left + 16 + 9
            call roto_letter
            mvi a, '8'
            lxi d, roto_left + 9 * 16 + 2
            call roto_letter
            mvi a, '6'
            lxi d, roto_left + 9 * 16 + 9
            call roto_letter

            ; 39 копий вывода двух клеток
            lxi h, roto_code
            mvi c, columns / 2
@copy:
            lxi d, roto_piece
            mvi b, roto_piece_end - roto_piece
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
            mvi m, LOW(roto_next)
            inx h
            mvi m, HIGH(roto_next)

            xra a
            sta step
            sta turn_y
            mvi a, 40
            sta turn_x
@loop:
            call roto_vectors
            call roto_offsets
            call roto_table
            call draw_roto
            call beat
            call present
            lxi h, turn_y           ; угол
            mov a, m
            adi 3
            mov m, a
            inx h                   ; фаза масштаба
            mov a, m
            adi 4
            mov m, a
            lxi h, step
            inr m
            mov a, m
            cpi roto_steps
            jnz @loop
            jmp clear_both

roto_piece:
            mvi a, 0
            add b
            mov l, a
            mov d, m
            mvi a, 0
            add b
            mov l, a
            mov e, m
            push d
roto_piece_end:

; Буква A в обе текстуры с адреса DE.
roto_letter:
            call glyph_addr
            mvi b, 7
@row:
            push d
            mov c, m
            inx h
            push h
            mvi l, 5
@column:
            mov a, c
            add a
            mov c, a
            ani 20h
            jz @empty
            mvi a, 11h
            stax d
            inr d
            mvi a, 06h
            stax d
            dcr d
@empty:
            inx d
            dcr l
            jnz @column
            pop h
            pop d
            mov a, e
            adi 16
            mov e, a
            dcr b
            jnz @row
            ret

; Шаги по текстуре на клетку вправо (du, dv) и вниз (eu, ev), 8.8.
; Клетка 6x8 точек экрана, поэтому шаг вниз в 4/3 раза длиннее.
roto_vectors:
            lxi h, sin_tab
            lda turn_x
            mov l, a
            mov a, m                ; масштаб: 61 + sin / 4, от 30 до 92
            adi 128
            rrc
            rrc
            ani 3Fh
            adi 29
            mov c, a
            rrc
            rrc
            ani 3Fh
            mov b, a
            rrc
            rrc
            ani 0Fh
            add b
            add c
            mov b, a                ; B = масштаб вниз, C = вправо
            lda turn_y
            mov l, a
            mov d, m                ; sin
            adi 64
            mov l, a
            mov e, m                ; cos
            push b
            push d
            mov b, e
            call @scaled
            shld roto_du
            pop d
            pop b
            push b
            push d
            mov b, d
            call @scaled
            shld roto_dv
            pop d
            pop b
            mov c, b
            push b
            push d
            mov b, e
            call @scaled
            shld roto_ev
            pop d
            pop b
            mov b, d
            call @scaled
            call negate
            shld roto_eu
            ret
; HL = B * C / 32
@scaled:
            call multiply_unsigned
            mvi c, 5
@shift:
            mov a, h
            ral
            mov a, h
            rar
            mov h, a
            mov a, l
            rar
            mov l, a
            dcr c
            jnz @shift
            ret

; Вписывает в roto_code смещения клеток, справа налево от центра экрана.
roto_offsets:
            lhld roto_dv
            call @start
            mvi a, columns / 2
@v_pair:
            push psw
            dad d
            mov a, h
            add a
            add a
            add a
            add a
            stax b
            inx b
            inx b
            inx b
            inx b
            inx b
            dad d
            mov a, h
            add a
            add a
            add a
            add a
            stax b
            inx b
            inx b
            inx b
            inx b
            inx b
            inx b
            pop psw
            dcr a
            jnz @v_pair
            lhld roto_du
            call @start
            mvi a, columns / 2
@u_pair:
            push psw
            dad d
            ldax b
            add h
            stax b
            inx b
            inx b
            inx b
            inx b
            inx b
            dad d
            ldax b
            add h
            stax b
            inx b
            inx b
            inx b
            inx b
            inx b
            inx b
            pop psw
            dcr a
            jnz @u_pair
            ret
; HL = шаг * 38, DE = -шаг, BC = первый операнд в roto_code
@start:
            mov d, h
            mov e, l
            dad h
            dad h
            dad h
            dad d
            dad h
            dad d
            dad h
            push h
            xchg
            call negate
            xchg
            pop h
            lxi b, roto_code + 1
            ret

; roto_cells[n] = четыре точки клетки, левый верх которой в точке n.
roto_table:
            lhld roto_du
            xchg
            lhld roto_dv
            call @half
            mov e, a                ; сдвиг на полклетки вправо
            lxi h, roto_left
            lxi b, roto_pairs
            mvi d, HIGH(roto_right)
@pairs:
            ldax d / ora m / stax b / inr e / inr l / inr c
            ldax d / ora m / stax b / inr e / inr l / inr c
            ldax d / ora m / stax b / inr e / inr l / inr c
            ldax d / ora m / stax b / inr e / inr l / inr c
            jnz @pairs
            lhld roto_eu
            xchg
            lhld roto_ev
            call @half
            mov e, a                ; на полклетки вниз
            mvi d, HIGH(roto_pairs)
            lxi h, roto_pairs
@cells:
            ldax d
            ani 14h
            mov c, a
            mov a, m
            ani 03h
            ora c
            inr h
            mov m, a
            dcr h
            inr e
            inr l
            jnz @cells
            ret
; A = индекс для половины шага (u = DE, v = HL), с округлением
@half:
            call @round
            add a
            add a
            add a
            add a
            mov b, a
            xchg
            call @round
            add b
            ret
@round:
            inr h                   ; (HL + 256) / 2 = HL / 2 + 0.5
            mov a, h
            ral
            mov a, h
            rar
            ret

draw_roto:
            ; начало: центр экрана минус 18 строк
            lhld roto_eu
            call minus_18
            shld roto_u
            lhld roto_ev
            call minus_18
            shld roto_v
            lxi h, 0
            dad sp
            shld saved_sp
            lhld back
            lxi d, 2 * row_len - 1  ; без первой и последней строки экрана
            dad d
            shld roto_dest
            mvi a, roto_height
            sta roto_rows
roto_line:
            lhld roto_v
            xchg
            lhld roto_ev
            dad d
            shld roto_v
            mov a, h
            add a
            add a
            add a
            add a
            mov b, a
            lhld roto_u
            xchg
            lhld roto_eu
            dad d
            shld roto_u
            mov a, h
            add b
            mov b, a
            lhld roto_dest
            sphl
            lxi d, row_len
            dad d
            shld roto_dest
            mvi h, HIGH(roto_cells)
            jmp roto_code
roto_next:
            lxi h, roto_rows
            dcr m
            jnz roto_line
            lhld saved_sp
            sphl
            ret
; HL = -18 * HL
minus_18:
            mov d, h
            mov e, l
            dad h
            dad h
            dad h
            dad d
            dad h
            jmp negate

; ---------------------------------------------------------- 8. финал ---

; Огонь считается прямо в видеопамяти: новая клетка зависит от суммы кодов
; двух клеток строкой ниже в показанном кадре. Яркостей пять, по числу
; четвертей: 00h; 04h, 10h; 05h, 12h; 07h, 16h; 17h. Коды подобраны так,
; что сумма двух кодов однозначно даёт сумму яркостей. Таблиц четыре, они
; по-разному остывают; какая достанется клетке, случайно.
fire_tab    equ scratch                 ; 4 страницы
fire_code   equ scratch + 400h          ; развёрнутый цикл строки
fire_shift  equ 32                      ; случайный сдвиг входа в цикл
fire_top    equ 22
fire_height equ screen_rows - fire_top
final_steps equ (fire_top + credit_lines * 2) * 4

scene_final:
            lxi h, colours_final
            call set_colours
            call build_fire
            xra a
            sta step
@loop:
            call clear_credits
            call draw_credits
            call draw_fire
            call crackle
            call present
            lxi h, step
            inr m
            mov a, m
            cpi final_steps
            jnz @loop
            jmp clear_both

build_fire:
            ; сумма кодов, затем яркость в четырёх таблицах
            ; коды цвета попадают в суммы крайних клеток: там огня нет
            lxi h, fire_tab
            lxi b, 400h
            call zero
            lxi h, fire_sums
@sum:
            mov a, m
            cpi 0FFh
            jz @code
            mov e, a
            inx h
            mvi d, HIGH(fire_tab)
            mvi b, 4
@table:
            mov a, m
            inx h
            stax d
            inr d
            dcr b
            jnz @table
            jmp @sum
@code:
            lxi h, fire_code
            mvi c, columns + fire_shift
@copy:
            mvi m, 06h              ; mvi b, случайная таблица
            inx h
            push h
            call random             ; следующая таблица: +1 или +3, чтобы
            mov a, h                ; все четыре встречались одинаково часто
            pop h
            ani 2
            inr a
            mov b, a
            lda fire_page
            add b
            ani 3
            sta fire_page
            adi HIGH(fire_tab)
            mov m, a
            inx h
            lxi d, fire_piece
            mvi b, fire_piece_end - fire_piece
@byte:
            ldax d
            mov m, a
            inx d
            inx h
            dcr b
            jnz @byte
            dcr c
            jnz @copy
            ret

; HL = клетка снизу слева в показанном кадре, DE = новая клетка
fire_piece:
            mov a, m
            inx h
            inx h
            add m
            dcx h
            mov c, a
            ldax b
            stax d
            inx d
fire_piece_end:
fire_cell   equ fire_piece_end - fire_piece + 2

; Сумма кодов и новый код в каждой из четырёх таблиц
fire_sums:
            db 00h, 00h, 00h, 00h, 00h
            db 04h, 04h, 00h, 00h, 00h
            db 05h, 04h, 10h, 00h, 00h
            db 07h, 05h, 10h, 04h, 10h
            db 08h, 04h, 10h, 00h, 00h
            db 09h, 05h, 10h, 04h, 10h
            db 0Ah, 05h, 12h, 05h, 10h
            db 0Bh, 05h, 12h, 05h, 10h
            db 0Ch, 07h, 12h, 05h, 12h
            db 0Eh, 07h, 16h, 07h, 12h
            db 10h, 04h, 00h, 00h, 00h
            db 12h, 04h, 10h, 00h, 00h
            db 14h, 04h, 10h, 00h, 00h
            db 15h, 05h, 10h, 04h, 10h
            db 16h, 05h, 10h, 04h, 10h
            db 17h, 05h, 12h, 05h, 10h
            db 19h, 07h, 12h, 05h, 12h
            db 1Ah, 05h, 12h, 05h, 10h
            db 1Bh, 07h, 12h, 05h, 12h
            db 1Ch, 07h, 16h, 07h, 12h
            db 1Dh, 07h, 16h, 07h, 12h
            db 1Eh, 17h, 16h, 07h, 16h
            db 20h, 04h, 10h, 00h, 00h
            db 22h, 05h, 10h, 04h, 10h
            db 24h, 05h, 12h, 05h, 10h
            db 26h, 05h, 12h, 05h, 10h
            db 27h, 07h, 12h, 05h, 12h
            db 28h, 07h, 12h, 05h, 12h
            db 29h, 07h, 16h, 07h, 12h
            db 2Ch, 07h, 16h, 07h, 12h
            db 2Dh, 17h, 16h, 07h, 16h
            db 2Eh, 17h, 17h, 17h, 16h
            db 0FFh
draw_fire:
            ; угли в нижней строке: очаги ползут по синусоиде, края случайные
            lhld back
            lxi d, (screen_rows - 1) * row_len
            dad d
            mvi b, columns / 2
            lda step
            mov c, a
            add a
            add c
            mov c, a                ; фаза очагов
@coal:
            push h
            call random
            mov a, c
            adi 17
            mov c, a
            mov e, a
            mvi d, HIGH(sin_tab)
            mov a, h
            ani 7Fh
            mov h, a
            ldax d
            add h
            mvi a, 17h
            jp @hot
            mvi a, 04h
@hot:
            pop h
            mov m, a
            inx h
            mov m, a
            inx h
            dcr b
            jnz @coal

            lhld front
            lxi d, (fire_top + 1) * row_len - 1
            dad d
            shld fire_src
            lhld back
            lxi d, fire_top * row_len
            dad d
            shld fire_dest
            mvi a, fire_height - 1
            sta fire_rows
fire_line:
            ; вход в цикл со случайной клетки, выход через 78 клеток
            call random
            mov a, h
            ani fire_shift - 1
            mov l, a
            mvi h, 0
            mov d, h
            mov e, l
            dad h
            dad h
            dad d
            dad h
            dad d                   ; * 11 (fire_cell)
            lxi d, fire_code
            dad d
            push h
            lxi d, columns * fire_cell
            dad d
            shld fire_patch
            mov a, m
            sta fire_saved + 1
            mvi m, 0C3h
            inx h
            mov c, m
            mvi m, LOW(fire_next)
            inx h
            mov b, m
            mvi m, HIGH(fire_next)
            pop h
            push b
            push h                  ; адрес входа
            lhld fire_dest
            xchg
            lhld fire_src
            ret
fire_next:
            inx h                   ; через код цвета
            shld fire_src_end + 1
            xchg
            inx h
            shld fire_dest
fire_src_end: lxi h, 0
            shld fire_src
            pop b
            lhld fire_patch
fire_saved: mvi m, 0
            inx h
            mov m, c
            inx h
            mov m, b
            lxi h, fire_rows
            dcr m
            jnz fire_line
            ret

; Редкий треск
crackle:
            call random
            mov a, h
            cpi 90
            rnc
            mov a, l
            ani 7
            inr a
            mov b, a
            jmp noise

clear_credits:
            lxi h, 0
            dad sp
            shld saved_sp
            lhld back
            lxi d, fire_top * row_len
            dad d
            sphl
            lxi h, 0
            mvi a, (fire_top * row_len + 43) / 44
@loop:
            push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h
            dcr a
            jnz @loop
            lhld saved_sp
            sphl
            ret

; Строка титров k стоит в строке экрана fire_top + 2k - step / 4.
draw_credits:
            lda step
            rrc
            rrc
            ani 3Fh
            mov b, a
            mvi a, fire_top
            sub b
            sta credit_row
            mvi a, credit_lines
            sta credit_left
            lxi h, credits
@line:
            mov e, m
            inx h
            mov d, m
            inx h
            lda credit_row
            cpi fire_top
            jnc @hidden
            push h
            add a
            call row_addr
            ldax d
            inx d
            mov c, a
            mvi b, 0
            dad b
            ldax d
            ora a
            jz @end
@char:
            mov m, a
            inx h
            inx d
            ldax d
            ora a
            jnz @char
@end:
            pop h
@hidden:
            lda credit_row
            adi 2
            sta credit_row
            lda credit_left
            dcr a
            sta credit_left
            jnz @line
            ret

; --------------------------------------------------------- 9. техника ---

; Неподвижная страница на 10 секунд (500 кадров).
scene_tech:
            lxi h, colours_tech
            call set_colours
            lxi h, tech_page
            call draw_page
            call present
            mvi b, 250
            call hold
            mvi b, 250
            call hold
            lxi h, 0
            call fill_back
            jmp clear_both

; Выводит в невидимый буфер строки списка HL: строка, колонка, текст, 0.
draw_page:
            mov a, m
            cpi 0FFh
            rz
            inx h
            xchg
            add a
            call row_addr
            ldax d
            inx d
            mov c, a
            mvi b, 0
            dad b
@char:
            ldax d
            inx d
            ora a
            jz @end
            mov m, a
            inx h
            jmp @char
@end:
            xchg
            jmp draw_page

; ------------------------------------------------- общее для сцен 4-9 ---

; Пустой экран и пустой невидимый буфер.
clear_both:
            lxi h, 0
            call fill_back
            call present
            lxi h, 0
            jmp fill_back

; Нота басовой линии на каждом восьмом шаге.
beat:
            lda step
            mov b, a
            ani 7
            rnz
            mov a, b
            rrc
            rrc
            rrc
            ani 7
            mov e, a
            mvi d, 0
            lxi h, bass
            dad d
            mov a, m
            jmp blip
bass:       db 50, 50, 37, 50, 33, 37, 44, 25

; Подпись HL (колонка, текст, 0) в строке caption_row обоих буферов.
put_caption:
            mov e, m
            mvi d, 0
            inx h
            push h
            lxi h, buf_a + caption_row * row_len
            dad d
            xchg
            pop h
@loop:
            mov a, m
            ora a
            rz
            inx h
            stax d
            push h
            lxi h, buf_delta
            dad d
            mov m, a
            pop h
            inx d
            jmp @loop

zero_row:
            mvi b, columns
            jmp zero_b

; A = B * C / 128, C = синус (-127..127)
scale_sin:
            call multiply
            dad h
            mov a, h
            ret

; HL = B * C со знаком
multiply:
            mov a, c
            ora a
            jp multiply_unsigned
            cma
            inr a
            mov c, a
            mov a, b
            cma
            inr a
            mov b, a
; HL = B * C, B со знаком, C без знака
multiply_unsigned:
            mov a, b
            ora a
            jp umul
            cma
            inr a
            mov b, a
            call umul
            jmp negate
; HL = B * C без знака
umul:
            mov h, b
            mvi l, 0
            mov e, c
            mov d, l
            dad h / jnc $+4 / dad d
            dad h / jnc $+4 / dad d
            dad h / jnc $+4 / dad d
            dad h / jnc $+4 / dad d
            dad h / jnc $+4 / dad d
            dad h / jnc $+4 / dad d
            dad h / jnc $+4 / dad d
            dad h / jnc $+4 / dad d
            ret

; Полный период синуса из четверти.
build_sin:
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

; ------------------------------------------------------------- вывеска ---

; Рисует картинку со страницы image в невидимый буфер, растянув 7 строк
; шрифта на height точек по вертикали (reverse = 1: вверх ногами). Выводит
; только строки, которые занимает слово, но на всю ширину вывески.
draw_sign:
            ; sign_src[y] = строка шрифта для каждой из 28 строк точек
            ; (7 = пустая строка)
            lxi h, sign_src
            mvi b, sign_h
            mvi a, 7
@fill:
            mov m, a
            inx h
            dcr b
            jnz @fill

            lda height
            mov c, a
            mvi a, sign_h
            sub c
            rar                     ; CY = 0 после sub
            sta sign_top_dot
            mov e, a
            mvi d, 0
            lxi h, sign_src
            dad d
            push h
            ; DE = 7 * 256 / height
            mov l, c
            mvi h, 0
            dad h
            lxi d, scale_tab
            dad d
            mov e, m
            inx h
            mov d, m
            pop b
            ; HL = DE / 2, половина шага для округления
            mov a, d
            ora a
            rar
            mov h, a
            mov a, e
            rar
            mov l, a
@scale:
            mov a, h
            cpi 7
            jnc @scaled
            lda reverse
            ora a
            mov a, h
            jz @store
            mvi a, 6
            sub h
@store:
            stax b
            inx b
            dad d
            jmp @scale
@scaled:
            lda image
            sta sign_top + 1
            adi 2
            sta sign_bottom + 1

            lxi h, 0
            dad sp
            shld saved_sp
            lda sign_top_dot        ; первая непустая строка клеток
            ani 0FEh
            mov c, a
            mvi b, 0
            lxi h, sign_src
            dad b
            shld sign_ptr
            adi sign_row * 2
            call row_addr
            lxi d, sign_col + 64
            dad d
            shld sign_dest
            mov a, c
            rar
            mov c, a
            mvi a, sign_rows        ; строк: sign_rows - 2 * первая
            sub c
            sub c
            sta sign_count

sign_line:
            ; SP = конец строки в буфере: строка выводится справа налево
            lhld sign_dest
            sphl
            lxi d, row_len
            dad d
            shld sign_dest
            lhld sign_ptr
            mov a, m
            inx h
            mov b, m
            inx h
            shld sign_ptr
            ; HL = конец строки A верхних половинок
            rrc
            rrc
            mov c, a
            ori 3Fh
            mov l, a
            mov a, c
            ani 1
sign_top:   adi 0
            mov h, a
            ; DE = конец строки B нижних половинок
            mov a, b
            rrc
            rrc
            mov c, a
            ori 3Fh
            mov e, a
            mov a, c
            ani 1
sign_bottom: adi 0
            mov d, a
            jmp blit
sign_next:
            lxi h, sign_count
            dcr m
            jnz sign_line
            lhld saved_sp
            sphl
            ret

; Две клетки строки вывески. build_tables повторяет этот кусок 32 раза.
blit_piece:
            ldax d
            ora m
            mov b, a
            dcx h
            dcx d
            ldax d
            ora m
            mov c, a
            dcx h
            dcx d
            push b
blit_end:
blit_len    equ blit_end - blit_piece

scale_tab:  dw 0
            dw 1792/1, 1792/2, 1792/3, 1792/4, 1792/5, 1792/6, 1792/7
            dw 1792/8, 1792/9, 1792/10, 1792/11, 1792/12, 1792/13, 1792/14
            dw 1792/15, 1792/16, 1792/17, 1792/18, 1792/19, 1792/20, 1792/21
            dw 1792/22, 1792/23, 1792/24, 1792/25, 1792/26, 1792/27, 1792/28

; --------------------------------------------------------------- точки ---

; Создаёт по точке на каждый пиксель шрифта в слове 0: место за краем
; экрана и скорость, с которой точка за steps шагов придёт в логотип.
make_particles:
            lxi h, particles
            shld part_ptr
            lxi h, logo_letters
            shld letter_ptr
            mvi a, sign_col * 2 + 4
            sta letter_x
@letter:
            lhld letter_ptr
            mov a, m
            inx h
            shld letter_ptr
            ora a
            jz @done
            call glyph_addr
            shld glyph_ptr
            mvi a, sign_row * 2 + 7
            sta target_y
            mvi b, 7
@row:
            lhld glyph_ptr
            mov c, m
            inx h
            shld glyph_ptr
            lda letter_x
            sta target_x
            mvi d, 5
@column:
            mov a, c
            add a
            mov c, a
            ani 20h
            jz @empty
            push b
            push d
            call make_particle
            pop d
            pop b
@empty:
            lxi h, target_x
            inr m
            inr m
            dcr d
            jnz @column
            lxi h, target_y
            inr m
            inr m
            dcr b
            jnz @row
            lda letter_x
            adi 12
            sta letter_x
            jmp @letter
@done:
            lhld part_ptr
            mvi m, 80h              ; признак конца: скорость 8080h
            inx h
            mvi m, 80h
            ret

make_particle:
            call random_speed
            shld speed_x
            call times_steps
            lda target_x
            add h
            mov h, a
            shld start_x
            call random_speed
            shld speed_y
            call times_steps
            lxi d, fall
            dad d
            lda target_y
            add h
            mov h, a
            shld start_y
            ; точка должна начинать путь за краем экрана
            cpi dots_y
            jnc @outside
            lda start_x + 1
            cpi dots_x
            jc make_particle
@outside:
            lhld speed_x
            call negate
            call @store
            lhld start_x
            call @store
            lhld speed_y
            call negate
            call @store
            lhld start_y
@store:
            xchg
            lhld part_ptr
            mov m, e
            inx h
            mov m, d
            inx h
            shld part_ptr
            ret

; HL = случайная скорость от -2 до 2 точек за шаг (8.8)
random_speed:
            call random
            mov l, h
            mov a, h
            add a
            sbb a
            mov h, a
            dad h
            dad h
            ret

; HL = HL * 48 (steps)
times_steps:
            mov d, h
            mov e, l
            dad h
            dad d
            dad h
            dad h
            dad h
            dad h
            ret

; Меняет знак скоростей всех точек.
negate_speeds:
            lxi h, particles
@loop:
            inx h
            mov a, m
            dcx h
            cpi 80h
            rz
            call @word
            inx h
            inx h
            call @word
            inx h
            inx h
            jmp @loop
@word:
            mov a, m
            cma
            adi 1
            mov m, a
            inx h
            mov a, m
            cma
            aci 0
            mov m, a
            inx h
            ret

; HL = gravity * A
gravity_at:
            mov l, a
            mvi h, 0
            dad h
            dad h
            dad h
            ret

; Стирает невидимый буфер, сдвигает все точки на шаг и рисует их.
; Стек идёт по списку точек: POP и PUSH быстрее всего читают и пишут память.
draw_particles:
            lxi h, 0
            call fill_back
            lxi h, 0
            dad sp
            shld saved_sp
            lxi sp, particles
plot_loop:
            pop d                   ; x += vx
            mov a, d
            cpi 80h
            jz plot_done
            pop h
            dad d
            push h
            inx sp
            inx sp
            mov a, h
            pop d                   ; y += vy + ускорение
            pop h
            dad d
plot_gravity: lxi d, 0
            dad d
            push h
            inx sp
            inx sp
            cpi dots_x
            jnc plot_loop
            mov e, a
            mov a, h
            cpi dots_y
            jnc plot_loop
            mov d, a
            mov l, a                ; HL = адрес строки y
plot_page:  mvi h, 0
            mov a, m
            inr h
            mov h, m
            mov l, a
            mov a, e                ; + x / 2
            ora a
            rar
            mov c, a
            mvi b, 0
            dad b
            mov a, d                ; маска четверти клетки
            ani 1
            adi HIGH(mask_tab)
            mov d, a
            ldax d
            ora m
            mov m, a
            jmp plot_loop
plot_done:
            lhld saved_sp
            sphl
            ret

; --------------------------------------------------------------- экран ---

; Заполняет невидимый буфер парой байтов HL.
fill_back:
            xchg
            lhld back
            lxi b, screen_len
            dad b
            mvi a, screen_len / 2 / 18
; Заполняет A * 36 байт перед адресом HL парой байтов DE.
fill_area:
            shld fill_end + 1
            lxi h, 0
            dad sp
            shld saved_sp
fill_end:   lxi sp, 0
            xchg
@loop:
            push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h
            push h / push h / push h / push h / push h / push h
            dcr a
            jnz @loop
            lhld saved_sp
            sphl
            ret

; Показывает невидимый буфер, не чаще раза в два кадра, и меняет буферы
; местами.
present:
            lhld back
            call paint
            lhld back
            dcx h                   ; с кода цвета первой строки
            jmp show_at
; То же без цвета: для заставки на экране монитора.
show:
            lhld back
show_at:
            push h
            call sync2
            pop h
            call set_base
            lhld front
            xchg
            lhld back
            shld front
            xchg
            shld back
            lda plot_page + 1
            xri HIGH(row_tab) ^ (HIGH(row_tab) + 2)
            sta plot_page + 1
            ret

; Цвет. ВГ75 работает в режиме прозрачных атрибутов: код 80h + биты цвета
; не занимает места на экране, а красит всё, что идёт за ним. Один такой
; код стоит в памяти перед каждой строкой. У чёрно-белого РК выводы цвета
; никуда не подключены, и там коды ничего не меняют.
;
; У Толкалина бит включает свой цвет (без битов белый), у Акименко и в
; Апогее гасит. Цифры справа налево: биты для схем 1, 2 и 3.
scheme_shift equ (scheme - 1) * 4
red         equ 80h | (0C91h >> scheme_shift & 0Fh)
green       equ 80h | (0554h >> scheme_shift & 0Fh)
blue        equ 80h | (09C8h >> scheme_shift & 0Fh)
yellow      equ 80h | (0415h >> scheme_shift & 0Fh)
magenta     equ 80h | (0889h >> scheme_shift & 0Fh)
cyan        equ 80h | (014Ch >> scheme_shift & 0Fh)
white       equ 80h

; Сдвиг за показ (по кругу из 36), затем пары: сколько строк, цвет; 0.
colours_rainbow:
            db 1, 7, red, 7, yellow, 7, green, 6, cyan, 3, blue, 6, magenta, 0
colours_roto:
            db 35, 7, red, 7, yellow, 7, green, 6, cyan, 3, blue, 6, magenta, 0
colours_stars:
            db 0, sign_row, cyan, sign_rows, yellow, screen_rows - sign_row - sign_rows, cyan, 0
colours_cube:
            db 0, caption_row, cyan, screen_rows - caption_row, yellow, 0
colours_pyramid:
            db 0, caption_row, yellow, screen_rows - caption_row, cyan, 0
colours_octa:
            db 0, caption_row, magenta, screen_rows - caption_row, green, 0
colours_final:
            db 0, fire_top, cyan, 7, red, 5, yellow, 2, white, 0
colours_tech:
            db 0, 10, yellow, 2, green, 2, cyan, 2, green, 2, cyan, 2, green, 2, cyan
            db 2, green, 2, cyan, 2, green, 2, cyan, 6, green, 0

; Развернуть список HL в таблицу цветов.
set_colours:
            mov a, m
            sta colour_speed
            inx h
            xchg
            lxi h, colours
            shld colour_ptr
            push d
            call @circle
            pop d
@circle:
            ldax d
            inx d
            ora a
            rz
            mov b, a
            ldax d
            inx d
@row:
            mov m, a
            inx h
            dcr b
            jnz @row
            jmp @circle

; Записать цвета строк в буфер HL и сдвинуть их для следующего показа.
paint:
            push b
            dcx h
            xchg
            lxi h, 0
            dad sp
            shld saved_sp
            lhld colour_ptr
            sphl
            xchg
            lxi b, row_len
            mvi a, screen_rows / 2
@rows:
            pop d
            mov m, e
            dad b
            mov m, d
            dad b
            dcr a
            jnz @rows
            lhld saved_sp
            sphl
            pop b
            lxi h, colour_ptr
            lda colour_speed
            add m
            cpi screen_rows
            jc @store
            sui screen_rows
@store:
            mov m, a
            ret

; ВГ75: 78 символов, 36 строк, 3 строки обратного хода, 8 линий в строке.
; ВТ57: канал 2 с автозагрузкой, буфер front.
setup_video:
            lxi h, vg75_cmd
            mvi m, 0
            dcx h
            mvi m, columns - 1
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
            lxi h, 4000h | (screen_len - 1)
            shld dma_last
            lhld front
            dcx h                   ; с кода цвета первой строки
            mvi a, 80h
            call set_dma
            mvi a, 0A4h
            sta dma_mode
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

exit:
            di
            lxi sp, stack
            call release_key
            mvi c, 1Fh              ; сначала стереть: там лежали таблицы
            call putc
            call init_video
            jmp prompt

release_key:
            xra a
            sta kbd_cols
            lda kbd_rows
            cpi 0FFh
            jnz release_key
            ret

; Начальный адрес ПДП := HL. Запись режима сбрасывает триггер байтов ВТ57.
; Счётчик тоже пишется каждый раз: если ВГ75 не получит часть кадра, он
; разойдётся с кадром, и картинка останется разорванной.
set_base:
            mvi a, 0A4h
set_dma:
            sta dma_mode
            mov a, l
            sta dma_addr
            mov a, h
            sta dma_addr
            lhld dma_last
            mov a, l
            sta dma_count
            mov a, h
            sta dma_count
            ret

; Ждёт B кадров.
hold:
            call sync1
            dcr b
            jnz hold
            ret

; Печатает строку HL (колонка, текст, 0) по букве, сразу в оба буфера.
type_text:
            mvi a, white
            sta buf_a + text_row * row_len - 1
            sta buf_b + text_row * row_len - 1
            mov e, m
            mvi d, 0
            inx h
            push h
            lxi h, buf_a + text_row * row_len
            dad d
            xchg                    ; DE = место в буфере A
            pop h
@loop:
            mov a, m
            ora a
            rz
            call sync1
            call sync1
            mov a, m
            inx h
            stax d
            push h
            lxi h, buf_delta
            dad d
            mov m, a
            pop h
            inx d
            cpi ' '
            cnz click
            jmp @loop

clear_text:
            lxi h, buf_a + text_row * row_len
            lxi b, columns
            call zero
            lxi h, buf_b + text_row * row_len
            lxi b, columns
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

; ---------------------------------------------------------- подготовка ---

build_tables:
            ; адреса 72 строк точек в обоих буферах
            lxi h, buf_a
            lxi d, row_tab
            call @rows
            lxi h, buf_b
            lxi d, row_tab + 200h
            call @rows

            ; маски точек: чётные y: 01h 02h, нечётные: 10h 04h
            lxi h, mask_tab
@masks:
            mvi m, 01h
            inr h
            mvi m, 10h
            inx h
            mvi m, 04h
            dcr h
            mvi m, 02h
            inr l
            jnz @masks

            ; 32 копии blit_piece и переход на sign_next
            lxi h, blit
            mvi c, 32
@copy:
            lxi d, blit_piece
            mvi b, blit_len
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
            mvi m, LOW(sign_next)
            inx h
            mvi m, HIGH(sign_next)
            ret

@rows:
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
            inr d
            mov a, h
            stax d
            dcr d
            inr e
            ret

; Картинка слова: 8 строк по 64 клетки верхних половинок (последняя
; пустая), затем столько же нижних.
build_words:
            lxi h, words
            lxi b, 4 * 1024
            call zero
            lxi h, word_list
            mvi a, HIGH(words)
@word:
            sta image_page
            mov a, m                ; ширина точки шрифта, 0 в конце списка
            ora a
            rz
            sta scale
            inx h
            mov a, m
            sta letter_x
            inx h
@letter:
            mov a, m
            inx h
            ora a
            jz @next
            push h
            call build_letter
            pop h
            jmp @letter
@next:
            lda image_page
            adi 4
            jmp @word

build_letter:
            call glyph_addr
            xra a
            sta image_row
@row:
            mov c, m
            inx h
            push h
            lda letter_x
            mov e, a                ; E = x
            mvi d, 5
@column:
            mov a, c
            add a
            mov c, a
            lda scale
            mov b, a
@dot:
            mov a, c
            ani 20h
            cnz image_dot
            inr e
            dcr b
            jnz @dot
            dcr d
            jnz @column
            pop h
            lda image_row
            inr a
            sta image_row
            cpi 7
            jnz @row
            ; следующая буква: 6 точек шрифта
            lda scale
            mov b, a
            add a
            add b
            add a
            mov b, a
            lda letter_x
            add b
            sta letter_x
            ret

; Точка x = E в строке image_row: в верхние и в нижние половинки.
image_dot:
            push b
            lda image_row
            rrc
            rrc
            mov b, a
            ani 0C0h
            mov l, a
            mov a, b
            ani 1
            mov h, a
            lda image_page
            add h
            mov h, a
            mov a, e
            ora a
            rar
            push psw
            ora l
            mov l, a
            pop psw
            lxi b, 0110h
            jnc @left
            lxi b, 0204h
@left:
            mov a, m
            ora b
            mov m, a
            inr h
            inr h
            mov a, m
            ora c
            mov m, a
            pop b
            ret

; HL = адрес буквы с кодом A (7 байт на букву). После русских букв
; 60h-7Eh в шрифте идут знаки из punctuation.
glyph_addr:
            push b
            push d
            sui 60h
            jnc @found
            adi 60h
            mov b, a
            mvi c, 31
            lxi h, punctuation
@search:
            mov a, m
            cmp b
            mov a, c
            jz @found
            inx h
            inr c
            jmp @search
@found:
            mov e, a
            mvi d, 0
            mov l, a
            mov h, d
            dad h
            dad h
            dad h
            mov a, l
            sub e
            mov l, a
            mov a, h
            sbb d
            mov h, a
            lxi d, font
            dad d
            pop d
            pop b
            ret

; Буква с кодом A как 6 столбцов по адресу DE (бит 0: верхняя точка,
; последний столбец пустой). DE сдвигается на 6.
glyph_columns:
            call glyph_addr
            push b
            xchg                    ; DE = буква, HL = столбцы
            push h
            mvi b, 6
            call zero_b
            pop h
            mvi c, 1                ; бит строки
@row:
            ldax d
            inx d
            push d
            push h
            mov d, a
            mvi e, 5
@column:
            mov a, d
            add a
            mov d, a
            ani 20h
            jz @empty
            mov a, m
            ora c
            mov m, a
@empty:
            inx h
            dcr e
            jnz @column
            pop h
            pop d
            mov a, c
            add a
            mov c, a
            jp @row                 ; семь строк: биты 0-6
            lxi d, 6
            dad d
            xchg
            pop b
            ret

; Столбцы всей строки HL (до нуля) по адресу DE.
text_columns:
            mov a, m
            ora a
            rz
            inx h
            push h
            call glyph_columns
            pop h
            jmp text_columns

; Обнуляет B байт с адреса HL.
zero_b:
            mvi m, 0
            inx h
            dcr b
            jnz zero_b
            ret

; Слово вывески := A
set_word:
            sta word
            add a
            add a
            adi HIGH(words)
            sta image
            ret

; HL = адрес начала строки, в которой лежит точка y = A (невидимый буфер)
row_addr:
            mov l, a
            lda plot_page + 1
            mov h, a
            mov a, m
            inr h
            mov h, m
            mov l, a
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

; -------------------------------------------------------------- данные ---

; Слово: ширина точки шрифта, отступ слева в точках, буквы, 0
word_list:
            db 2, 4                 ; РАДИО-86РК
logo_letters:
            db "radio-86rk", 0
            db 3, 11, "priwet", 0   ; ПРИВЕТ
            db 5, 21, "|to", 0      ; ЭТО
            db 4, 6, "intro", 0     ; ИНТРО
            db 0

word_heights: db 14, 21, 28, 28

punctuation: db "-86 ,.!"

; Коды 60h-7Eh, затем знаки из punctuation
font:
            db 12h, 15h, 15h, 1Dh, 15h, 15h, 12h ; Ю
            db 0Eh, 11h, 11h, 1Fh, 11h, 11h, 11h ; А
            db 1Fh, 10h, 10h, 1Eh, 11h, 11h, 1Eh ; Б
            db 12h, 12h, 12h, 12h, 12h, 1Fh, 01h ; Ц
            db 06h, 0Ah, 0Ah, 0Ah, 0Ah, 1Fh, 11h ; Д
            db 1Fh, 10h, 10h, 1Eh, 10h, 10h, 1Fh ; Е
            db 0Eh, 15h, 15h, 15h, 0Eh, 04h, 04h ; Ф
            db 1Fh, 10h, 10h, 10h, 10h, 10h, 10h ; Г
            db 11h, 11h, 0Ah, 04h, 0Ah, 11h, 11h ; Х
            db 11h, 11h, 13h, 15h, 19h, 11h, 11h ; И
            db 15h, 11h, 13h, 15h, 19h, 11h, 11h ; Й
            db 11h, 12h, 14h, 18h, 14h, 12h, 11h ; К
            db 07h, 09h, 09h, 09h, 09h, 09h, 11h ; Л
            db 11h, 1Bh, 15h, 15h, 11h, 11h, 11h ; М
            db 11h, 11h, 11h, 1Fh, 11h, 11h, 11h ; Н
            db 0Eh, 11h, 11h, 11h, 11h, 11h, 0Eh ; О
            db 1Fh, 11h, 11h, 11h, 11h, 11h, 11h ; П
            db 0Fh, 11h, 11h, 0Fh, 05h, 09h, 11h ; Я
            db 1Eh, 11h, 11h, 1Eh, 10h, 10h, 10h ; Р
            db 0Eh, 11h, 10h, 10h, 10h, 11h, 0Eh ; С
            db 1Fh, 04h, 04h, 04h, 04h, 04h, 04h ; Т
            db 11h, 11h, 11h, 0Fh, 01h, 11h, 0Eh ; У
            db 15h, 15h, 15h, 0Eh, 15h, 15h, 15h ; Ж
            db 1Eh, 11h, 11h, 1Eh, 11h, 11h, 1Eh ; В
            db 10h, 10h, 10h, 1Eh, 11h, 11h, 1Eh ; Ь
            db 11h, 11h, 11h, 19h, 15h, 15h, 19h ; Ы
            db 0Eh, 11h, 01h, 06h, 01h, 11h, 0Eh ; З
            db 15h, 15h, 15h, 15h, 15h, 15h, 1Fh ; Ш
            db 0Eh, 11h, 01h, 07h, 01h, 11h, 0Eh ; Э
            db 15h, 15h, 15h, 15h, 15h, 1Fh, 01h ; Щ
            db 11h, 11h, 11h, 0Fh, 01h, 01h, 01h ; Ч
            db 00h, 00h, 00h, 0Eh, 00h, 00h, 00h ; -
            db 0Eh, 11h, 11h, 0Eh, 11h, 11h, 0Eh ; 8
            db 06h, 08h, 10h, 1Eh, 11h, 11h, 0Eh ; 6
            db 00h, 00h, 00h, 00h, 00h, 00h, 00h ; пробел
            db 00h, 00h, 00h, 00h, 0Ch, 04h, 08h ; ,
            db 00h, 00h, 00h, 00h, 00h, 0Ch, 0Ch ; .
            db 04h, 04h, 04h, 04h, 04h, 00h, 04h ; !

quarter_sin:
            db 0, 3, 6, 9, 12, 16, 19, 22, 25, 28, 31, 34, 37
            db 40, 43, 46, 49, 51, 54, 57, 60, 63, 65, 68, 71, 73
            db 76, 78, 81, 83, 85, 88, 90, 92, 94, 96, 98, 100, 102
            db 104, 106, 107, 109, 111, 112, 113, 115, 116, 117, 118, 120, 121
            db 122, 122, 123, 124, 125, 125, 126, 126, 126, 127, 127, 127, 127

; Перспектива: множители 256ths по (z + 128) / 4 для y и x
zoom_y:
            db 122, 119, 116, 114, 111, 109, 107, 105, 103, 101, 99, 97, 95, 94, 92, 91
            db 89, 88, 86, 85, 83, 82, 81, 80, 78, 77, 76, 75, 74, 73, 72, 71
            db 70, 69, 68, 67, 67, 66, 65, 64, 63, 63, 62, 61, 61, 60, 59, 59
            db 58, 57, 57, 56, 55, 55, 54, 54, 53, 53, 52, 52, 51, 51, 50, 50
zoom_x:
            db 162, 159, 155, 152, 149, 146, 143, 140, 137, 134, 132, 129, 127, 125, 123, 121
            db 119, 117, 115, 113, 111, 109, 108, 106, 105, 103, 102, 100, 99, 97, 96, 95
            db 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78
            db 77, 76, 75, 75, 74, 73, 72, 72, 71, 70, 70, 69, 68, 68, 67, 66

; Колонка и текст. Русские буквы в КОИ-7 стоят на месте строчных латинских.
; 32 КБАЙТА ПАМЯТИ, 1.78 МГЦ И НИ ОДНОГО СПРАЙТА
text_logo:  db 16, "32 kbajta pamqti, 1.78 mgc i ni odnogo sprajta", 0
; ВСЕМ, КТО ПАЯЛ ЕГО ПО ЖУРНАЛУ "РАДИО"
text_hello: db 20, "wsem, kto paql ego po vurnalu ", 22h, "radio", 22h, 0
; НЕ МУЛЬТФИЛЬМ: ВСЕ СЧИТАЕТСЯ НА ХОДУ
text_this:  db 21, "ne mulxtfilxm: wse s~itaetsq na hodu", 0
; НА АССЕМБЛЕРЕ КР580ВМ80А
text_intro: db 27, "na assemblere kr580wm80a", 0
; А ТЕПЕРЬ ОТОЙДИТЕ ОТ ЭКРАНА...
text_again: db 24, "a teperx otojdite ot |krana...", 0

; Заставка «Радио-86»
splash_big:
            db 0F0h, 0E1h, 0C8h, 09Ch, 007h, 01Ch ; ####    ###    ###  #   #  ###       ###   ###
            db 089h, 022h, 048h, 0A2h, 008h, 0A0h ; #   #  #  #   #  #  #   # #   #     #   # #
            db 08Ah, 024h, 049h, 0A2h, 007h, 03Ch ; #   # #   #  #   #  #  ## #   #      ###  ####
            db 0F3h, 0E4h, 04Ah, 0A2h, 068h, 0A2h ; ####  #####  #   #  # # # #   #  ## #   # #   #
            db 082h, 024h, 04Ch, 0A2h, 008h, 0A2h ; #     #   #  #   #  ##  # #   #     #   # #   #
            db 082h, 02Fh, 0E8h, 09Ch, 007h, 01Ch ; #     #   # ####### #   #  ###       ###   ###
; Адрес на экране, текст, 0; в конце адрес 0
splash_text:
; ПЕРСОНАЛЬНЫЙ КОМПЬЮТЕР РАДИОЛЮБИТЕЛЯ
            dw mon_screen + 13 * mon_row + 19
            db "personalxnyj kompx`ter radiol`bitelq", 0
; МИКРОПРОЦЕССОР ......... КР580ИК80А
            dw mon_screen + 15 * mon_row + 19
            db "mikroprocessor ......... kr580ik80a", 0
; ОБ'ЕМ ОЗУ .............. 16 (32) КБАЙТ
            dw mon_screen + 16 * mon_row + 19
            db "ob'em ozu .............. 16 (32) kbajt", 0
; ОБ'ЕМ ПЗУ .............. 2 КБАЙТ
            dw mon_screen + 17 * mon_row + 19
            db "ob'em pzu .............. 2 kbajt", 0
; ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ:
            dw mon_screen + 18 * mon_row + 19
            db "programmnoe obespe~enie:", 0
; - МОНИТОР
            dw mon_screen + 19 * mon_row + 24
            db "- monitor", 0
; - ИНТЕРПРЕТАТОР БЕЙСИКА
            dw mon_screen + 20 * mon_row + 24
            db "- interpretator bejsika", 0
; - РЕДАКТОР ТЕКСТА
            dw mon_screen + 21 * mon_row + 24
            db "- redaktor teksta", 0
; - АССЕМБЛЕР
            dw mon_screen + 22 * mon_row + 24
            db "- assembler", 0
            dw 0

; РАДИО-86РК и приглашение, как у монитора
fake_title: db 1Fh, 0Dh, 0Ah, "radio-86rk"
fake_prompt: db 0Dh, 0Ah, "-->", 0
fake_dump:  db "D0,5F", 0

letters_go: db "poehali", 0                     ; ПОЕХАЛИ
text_cube:  db 37, "kub", 0
text_pyramid: db 34, "piramida", 0
text_octa:  db 35, "okta|dr", 0

; ПРИВЕТ ВСЕМ, КТО ПОМНИТ ЗАПАХ КАНИФОЛИ!
letters_wave: db "priwet wsem, kto pomnit zapah kanifoli!", 0

; Страница о технике: строка, колонка, текст, 0; в конце 0FFh.
tech_page:
; КАК ЭТО СДЕЛАНО
            db 7, 31, "kak |to sdelano", 0
; ПРОГРАММА: размер БАЙТ НА АССЕМБЛЕРЕ КР580ВМ80А
            db 11, 10, "programma", 0
            db 11, 22, program_size / 1000 % 10 + 30h, program_size / 100 % 10 + 30h, program_size / 10 % 10 + 30h, program_size / 1 % 10 + 30h
            db " bajt na assemblere kr580wm80a", 0
; ЭКРАН: 156X72 ТОЧКИ ИЗ СИМВОЛОВ С ЧЕТВЕРТЯМИ КЛЕТКИ
            db 13, 10, "|kran", 0
            db 13, 22, "156X72 to~ki iz simwolow s ~etwertqmi kletki", 0
; ВГ75: 36 СТРОК ПО 8 ЛИНИЙ, ЧТОБЫ НЕ БЫЛО ЩЕЛЕЙ
            db 15, 10, "wg75", 0
            db 15, 22, "36 strok po 8 linij, ~toby ne bylo }elej", 0
; ПДП ВТ57: ДВА БУФЕРА, АДРЕС МЕНЯЕТСЯ НА ОБРАТНОМ ХОДУ
            db 17, 10, "pdp wt57", 0
            db 17, 22, "dwa bufera, adres menqetsq na obratnom hodu", 0
; СТЕК: PUSH СТИРАЕТ 2844 БАЙТ ЭКРАНА ЗА 9 МС
            db 19, 10, "stek", 0
            db 19, 22, "PUSH stiraet 2844 bajt |krana za 9 ms", 0
; ЛОГОТИП: ВЗРЫВ ИЗ 147 ТОЧЕК, ПРОИГРАННЫЙ НАЗАД
            db 21, 10, "logotip", 0
            db 21, 22, "wzryw iz 147 to~ek, proigrannyj nazad", 0
; ФИГУРЫ: ПОВОРОТ И ПЕРСПЕКТИВА ПО ТАБЛИЦАМ, 25 КАДРОВ/С
            db 23, 10, "figury", 0
            db 23, 22, "poworot i perspektiwa po tablicam, 25 kadrow/s", 0
; РОТОЗУМ: КОД ПРАВИТ САМ СЕБЯ, ОДНО ЧТЕНИЕ НА 4 ТОЧКИ
            db 25, 10, "rotozum", 0
            db 25, 22, "kod prawit sam sebq, odno ~tenie na 4 to~ki", 0
; ОГОНЬ: СЧИТАЕТСЯ ПРЯМО В ВИДЕОПАМЯТИ, 5 ЯРКОСТЕЙ
            db 27, 10, "ogonx", 0
            db 27, 22, "s~itaetsq prqmo w wideopamqti, 5 qrkostej", 0
; ЗВУК: EI И DI: ВЫВОД INTE ПРОЦЕССОРА, БЕЗ ТАЙМЕРА
            db 29, 10, "zwuk", 0
            db 29, 22, "EI i DI: wywod INTE processora, bez tajmera", 0
; ЦВЕТ: ПРОЗРАЧНЫЙ АТРИБУТ В НАЧАЛЕ КАЖДОЙ СТРОКИ
            db 31, 10, "cwet", 0
            db 31, 22, "prozra~nyj atribut w na~ale kavdoj stroki", 0
            db 0FFh

; Титры: колонка, текст
credits:    dw credit_1, credit_none, credit_2, credit_3, credit_4, credit_none
            dw credit_5, credit_6, credit_7, credit_11, credit_12, credit_none
            dw credit_8, credit_9, credit_none, credit_10
credits_end:
credit_lines equ (credits_end - credits) / 2
credit_none: db 0, 0
; ИНТРО ДЛЯ РАДИО-86РК
credit_1:   db 29, "intro dlq radio-86rk", 0
; АВТОР: АЛЕКСАНДР ДЕМИН, 2026
credit_2:   db 25, "awtor: aleksandr demin, 2026", 0
; ГРАФИКА: ЧЕТВЕРТИ СИМВОЛОВ
credit_3:   db 26, "grafika: ~etwerti simwolow", 0
; ЗВУК: ДИНАМИК И ТЕРПЕНИЕ
credit_4:   db 27, "zwuk: dinamik i terpenie", 0
; СПАСИБО СОЗДАТЕЛЯМ КОМПЬЮТЕРА
credit_5:   db 24, "spasibo sozdatelqm kompx`tera", 0
; Д. ГОРШКОВУ, Г. ЗЕЛЕНКО, С. ПОПОВУ
credit_6:   db 22, "d. gor{kowu, g. zelenko, s. popowu", 0
; ЖУРНАЛУ "РАДИО",
credit_7:   db 31, "vurnalu ", 22h, "radio", 22h, ",", 0
; ФОРУМАМ NEDOPC.ORG, ZX-PK.RU
credit_11:  db 25, "forumam NEDOPC.ORG, ZX-PK.RU", 0
; И ВСЕМ ЖИВУЩИМ ЭНТУЗИАСТАМ ВЕЧНОГО РК
credit_12:  db 20, "i wsem viwu}im |ntuziastam we~nogo rk", 0
; И ВСЕМ, КТО ПАЯЛ, НАБИРАЛ КОДЫ
credit_8:   db 24, "i wsem, kto paql, nabiral kody", 0
; И ЖДАЛ, ПОКА ЗАГРУЗИТСЯ ЛЕНТА
credit_9:   db 24, "i vdal, poka zagruzitsq lenta", 0
; КОНЕЦ. ПЕРЕМОТАЙТЕ КАССЕТУ
credit_10:  db 26, "konec. peremotajte kassetu", 0

seed:       dw 0ACE1h
front:      dw 0
back:       dw 0
saved_sp:   dw 0
dma_last:   dw 0                        ; 4000h + длина экрана - 1
step:       db 0
colour_ptr: dw 0
colour_speed: db 0
angle:      db 0
word:       db 0
image:      db 0
sign_top_dot: db 0
next_word:  db 0
height:     db 0
reverse:    db 0
sign_dest:  dw 0
sign_ptr:   dw 0
sign_count: db 0
sign_src:   ds sign_h
part_ptr:   dw 0
letter_ptr: dw 0
glyph_ptr:  dw 0
letter_x:   db 0
target_x:   db 0
target_y:   db 0
speed_x:    dw 0
speed_y:    dw 0
start_x:    dw 0
start_y:    dw 0
scale:      db 0
image_page: db 0
image_row:  db 0
drop_count: db 0
star_x:     db 0
zoom_index: db 0
zoom_step:  dw 0
turn_y:     db 0
turn_x:     db 0
sin_y:      db 0
cos_y:      db 0
sin_x:      db 0
cos_x:      db 0
ring_x:     db 0
ring_z:     db 0
ring_h:     db 0
ring_d:     db 0
ring_p:     db 0
ring_q:     db 0
ring_r:     db 0
ring_s:     db 0
shape:      ds 6
target:     ds 6
point_ptr:  dw 0
points:     ds 24
wave_ptr:   dw 0
wave_phase: db 0
roto_du:    dw 0
roto_dv:    dw 0
roto_eu:    dw 0
roto_ev:    dw 0
roto_u:     dw 0
roto_v:     dw 0
roto_dest:  dw 0
roto_rows:  db 0
roto_dx:    db 0
fire_src:   dw 0
fire_dest:  dw 0
fire_rows:  db 0
fire_patch: dw 0
credit_ptr: dw 0
credit_row: db 0
credit_left: db 0
fire_page:  db 0

; Размер программы для страницы о технике
program_end:
program_size equ program_end
