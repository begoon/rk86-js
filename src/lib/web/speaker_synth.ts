// Синтез звука 1-битного спикера РК86 по тактам CPU.
//
// Основной поток присылает фронты линии спикера (такт CPU + уровень) и
// текущий такт CPU. Синтезатор, работающий в AudioWorklet, сам ведёт
// «такт воспроизведения» (~37 тактов на сэмпл при 48 кГц) и вставляет
// каждый фронт в выходной поток как ступеньку с ограниченной полосой
// (band-limited step, как blip_buf в эмуляторах ZX Spectrum и NES):
// импульс windowed-sinc в дробной позиции фронта, проинтегрированный в
// ступеньку. Фронты не округляются до границы сэмпла, гармоники выше
// половины частоты дискретизации не заворачиваются в слышимый диапазон
// (aliasing — «грязь» прямоугольного сигнала), а ШИМ-звук даёт плавные
// промежуточные уровни.
//
// Такт воспроизведения отстаёт от последнего известного такта CPU на
// lead секунд — это буфер против неровной работы основного потока. Если
// буфер кончился (пауза, тяжёлый кадр), воспроизведение замирает и ждёт,
// пока буфер снова наберётся. Если CPU убежал слишком далеко вперёд
// (турбо, фоновая вкладка), воспроизведение перескакивает вперёд.
// Медленный уход часов аудиокарты относительно часов браузера
// подтягивается небольшим изменением скорости воспроизведения.

export interface SpeakerSynthOptions {
    sampleRate: number;
    cpuFreq: number;
    leadS?: number;
    maxLagS?: number;
    gain?: number;
    // Только для тестов: отдавать средний уровень 0..1 без фильтра
    // постоянной составляющей и без усиления.
    raw?: boolean;
}

export interface SpeakerSynthStats {
    underruns: number;
    skips: number;
}

// Подстройка скорости воспроизведения покрывает только медленный уход
// часов аудиокарты от часов браузера (доли процента и меньше). Она должна
// быть очень мягкой: неровность квантов основного потока иначе
// превращается в «плавающую» высоту тона. Крупные расхождения решают
// ожидание буфера и перескок.
const MAX_RATE_ADJUST = 0.0005;
// Поправка скорости на секунду рассинхрона (до ограничения).
const RATE_GAIN_PER_S = 0.02;
// Постоянная времени сглаживания рассинхрона, секунд.
const ERROR_SMOOTHING_S = 2;
// Однополюсный фильтр постоянной составляющей (~40 Гц при 48 кГц):
// динамик реагирует только на изменения уровня.
const DC_BLOCK_R = 0.995;

// Ядро ступеньки: windowed-sinc (окно Блэкмана) на KERNEL_TAPS сэмплов с
// центром через KERNEL_HALF сэмплов (это и есть задержка выхода), срез
// на CUTOFF от частоты Найквиста, KERNEL_PHASES дробных позиций.
const KERNEL_TAPS = 32;
const KERNEL_HALF = KERNEL_TAPS / 2;
const KERNEL_PHASES = 256;
const CUTOFF = 0.9;
const RING = 64; // степень двойки, больше KERNEL_TAPS

function buildKernel(): Float32Array {
    const table = new Float32Array(KERNEL_PHASES * KERNEL_TAPS);
    for (let p = 0; p < KERNEL_PHASES; p++) {
        const frac = p / KERNEL_PHASES;
        let sum = 0;
        for (let k = 0; k < KERNEL_TAPS; k++) {
            const x = k - KERNEL_HALF - frac;
            const sinc = x === 0 ? 1 : Math.sin(Math.PI * CUTOFF * x) / (Math.PI * CUTOFF * x);
            const window =
                Math.abs(x) >= KERNEL_HALF
                    ? 0
                    : 0.42 + 0.5 * Math.cos((Math.PI * x) / KERNEL_HALF) + 0.08 * Math.cos((2 * Math.PI * x) / KERNEL_HALF);
            const v = sinc * window;
            table[p * KERNEL_TAPS + k] = v;
            sum += v;
        }
        for (let k = 0; k < KERNEL_TAPS; k++) table[p * KERNEL_TAPS + k] /= sum;
    }
    return table;
}

export class SpeakerSynth {
    readonly ticksPerSample: number;
    readonly leadTicks: number;
    readonly maxLagTicks: number;
    readonly gain: number;
    readonly cpuFreq: number;
    readonly raw: boolean;
    private readonly errorAlpha: number;

    private playTick = Number.NaN;
    private knownTick = Number.NaN;
    private level = 0;
    private buffering = true;
    private smoothedError = 0;
    private edgeTicks: number[] = [];
    private edgeLevels: number[] = [];
    private head = 0;
    private readonly kernel = buildKernel();
    // Производная выхода на ближайшие RING сэмплов и её интеграл.
    private readonly diff = new Float32Array(RING);
    private ringPos = 0;
    private integral = 0;
    private dcX = 0;
    private dcY = 0;
    readonly stats: SpeakerSynthStats = { underruns: 0, skips: 0 };

    constructor(options: SpeakerSynthOptions) {
        this.cpuFreq = options.cpuFreq;
        this.ticksPerSample = options.cpuFreq / options.sampleRate;
        this.leadTicks = (options.leadS ?? 0.06) * options.cpuFreq;
        this.maxLagTicks = (options.maxLagS ?? 0.25) * options.cpuFreq;
        this.gain = options.gain ?? 0.2;
        this.raw = options.raw ?? false;
        this.errorAlpha = 1 / (ERROR_SMOOTHING_S * options.sampleRate);
    }

    // edges: пары [такт, уровень, такт, уровень, ...] по возрастанию
    // тактов; nowTick — такт CPU на момент отправки.
    push(edges: ArrayLike<number>, nowTick: number): void {
        for (let i = 0; i + 1 < edges.length; i += 2) {
            this.edgeTicks.push(edges[i]);
            this.edgeLevels.push(edges[i + 1]);
        }
        if (Number.isNaN(this.playTick)) this.playTick = nowTick;
        this.knownTick = nowTick;
    }

    render(out: Float32Array): void {
        for (let i = 0; i < out.length; i++) {
            const level = this.nextSample();
            out[i] = this.raw ? level : this.dcBlock(level);
        }
        this.compact();
    }

    // Следующий выходной сэмпл (уровень линии 0..1, задержанный на
    // KERNEL_HALF сэмплов и сглаженный ядром).
    private nextSample(): number {
        // Пока буфер пуст, такт воспроизведения стоит, но уже вставленные
        // ступеньки доигрываются: пауза получается тишиной после фронта, а
        // не замершей на середине ступенькой.
        this.advance();
        this.integral += this.diff[this.ringPos];
        this.diff[this.ringPos] = 0;
        this.ringPos = (this.ringPos + 1) & (RING - 1);
        return this.integral;
    }

    // Продвигает воспроизведение на один сэмпл, вставляя попавшие в него
    // фронты. false — буфер пуст, такт воспроизведения стоит.
    private advance(): boolean {
        if (Number.isNaN(this.playTick)) return false;
        const behind = this.knownTick - this.playTick;
        if (behind > this.maxLagTicks) {
            this.skipTo(this.knownTick - this.leadTicks);
            this.stats.skips += 1;
        }
        if (this.buffering) {
            if (this.knownTick - this.playTick < this.leadTicks) return false;
            this.buffering = false;
            this.smoothedError = 0;
        }
        const error = this.knownTick - this.leadTicks - this.playTick;
        this.smoothedError += (error - this.smoothedError) * this.errorAlpha;
        const adjust = Math.max(
            -MAX_RATE_ADJUST,
            Math.min(MAX_RATE_ADJUST, (this.smoothedError / this.cpuFreq) * RATE_GAIN_PER_S),
        );
        const t0 = this.playTick;
        const span = this.ticksPerSample * (1 + adjust);
        const t1 = t0 + span;
        if (t1 > this.knownTick) {
            this.buffering = true;
            this.stats.underruns += 1;
            return false;
        }
        while (this.head < this.edgeTicks.length && this.edgeTicks[this.head] < t1) {
            const frac = Math.max(0, this.edgeTicks[this.head] - t0) / span;
            this.step(this.edgeLevels[this.head], frac);
            this.head += 1;
        }
        this.playTick = t1;
        return true;
    }

    // Ступенька до уровня level в дробной позиции frac текущего сэмпла.
    private step(level: number, frac: number): void {
        const delta = level - this.level;
        this.level = level;
        if (delta === 0) return;
        const phase = Math.min(KERNEL_PHASES - 1, Math.floor(frac * KERNEL_PHASES));
        const base = phase * KERNEL_TAPS;
        for (let k = 0; k < KERNEL_TAPS; k++) {
            this.diff[(this.ringPos + k) & (RING - 1)] += delta * this.kernel[base + k];
        }
    }

    private skipTo(tick: number): void {
        while (this.head < this.edgeTicks.length && this.edgeTicks[this.head] < tick) {
            this.step(this.edgeLevels[this.head], 0);
            this.head += 1;
        }
        this.playTick = tick;
    }

    private dcBlock(level: number): number {
        const x = level * this.gain;
        this.dcY = x - this.dcX + DC_BLOCK_R * this.dcY;
        this.dcX = x;
        return this.dcY;
    }

    private compact(): void {
        if (this.head > 4096 && this.head * 2 > this.edgeTicks.length) {
            this.edgeTicks.splice(0, this.head);
            this.edgeLevels.splice(0, this.head);
            this.head = 0;
        }
    }
}
