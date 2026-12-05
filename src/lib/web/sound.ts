// 1-битный спикер РК86: вместо синтеза частоты по полупериоду EI/DI
// напрямую драйвим линию динамика — DC-источник через GainNode, по
// каждому изменению IFF переключаем gain между 0 и `on_gain`. Время
// каждого фронта планируется в координатах AudioContext по CPU-тикам,
// поэтому форма волны точно повторяет паттерн EI/DI (бипы, чирпы,
// PWM-музыка — всё естественно).

// Данная реализация звука во многом заимствована из эмулятора 86rk.ru
// Виктора Поединка.

const CPU_FREQ = 1780000;
const ON_GAIN = 0.1;

// Фронты планируются с постоянным опережением LEAD_S относительно
// часов AudioContext. CPU работает микро-квантами, которые догоняют уже
// прошедшее wall-clock-время, поэтому тики кванта «опаздывают» на его
// длину. Раньше каждое такое опоздание сбрасывало время на currentTime, и
// фаза первого фронта в каждом кванте прыгала на несколько миллисекунд —
// отсюда «грязный» звук. Теперь время фронтов идёт строго по тикам, а
// ресинк происходит только когда опережение уходит из [MIN_LEAD_S,
// MAX_LEAD_S] (пауза, фоновая вкладка, CPU не успевает за реальным
// временем).
export const LEAD_S = 0.05;
export const MIN_LEAD_S = 0.01;
export const MAX_LEAD_S = 0.2;

export class SoundClock {
    audio_time = 0;
    last_ticks = 0;
    initialized = false;
    resyncs = 0;

    constructor(private freq = CPU_FREQ) {}

    // Время AudioContext для фронта на тике cpu_ticks, если сейчас его
    // часы показывают now.
    when(cpu_ticks: number, now: number): number {
        if (!this.initialized) {
            this.initialized = true;
            this.last_ticks = cpu_ticks;
            this.audio_time = now + LEAD_S;
            return this.audio_time;
        }
        this.audio_time += (cpu_ticks - this.last_ticks) / this.freq;
        this.last_ticks = cpu_ticks;
        const lead = this.audio_time - now;
        if (lead < MIN_LEAD_S || lead > MAX_LEAD_S) {
            this.audio_time = now + LEAD_S;
            this.resyncs += 1;
        }
        return this.audio_time;
    }
}

export class Sound {
    audioCtx: AudioContext;
    gain: GainNode;
    source: AudioBufferSourceNode;
    clock = new SoundClock();

    constructor() {
        this.audioCtx = new AudioContext();
        this.audioCtx.resume();
        const buffer = this.audioCtx.createBuffer(1, 1, 48000);
        buffer.getChannelData(0)[0] = 1.0;
        this.gain = new GainNode(this.audioCtx, { gain: 0 });
        this.gain.connect(this.audioCtx.destination);
        this.source = new AudioBufferSourceNode(this.audioCtx, { loop: true, buffer });
        this.source.connect(this.gain);
        this.source.start();
    }

    out(level: number, cpu_ticks: number): void {
        // браузер мог авто-suspend-нуть контекст в фоновой вкладке;
        // resume() после первого жеста уже не требует нового жеста.
        if (this.audioCtx.state === "suspended") this.audioCtx.resume();
        const when = this.clock.when(cpu_ticks, this.audioCtx.currentTime);
        this.gain.gain.setValueAtTime(level ? ON_GAIN : 0, when);
    }

    done(): void {
        try {
            this.source.stop();
        } catch {}
        this.source.disconnect();
        this.gain.disconnect();
        this.audioCtx.close();
    }
}
