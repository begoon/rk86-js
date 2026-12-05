// 1-битный спикер РК86. Фронты линии спикера (каждое изменение IFF по
// EI/DI) копятся вместе с тактом CPU и раз в квант исполнителя уходят в
// AudioWorklet, где SpeakerSynth (`speaker_synth.ts`) превращает их в
// сэмплы, усредняя уровень по тактам каждого сэмпла. Время звука ведут
// такты CPU, а не момент исполнения JavaScript, поэтому квантование
// исполнителя и неровная работа основного потока на звук не влияют.
//
// Прежняя схема переключала GainNode через setValueAtTime на каждый
// фронт; она округляла фронты до сэмпла и сбивала фазу на стыках квантов.

// Данная реализация звука во многом заимствована из эмулятора 86rk.ru
// Виктора Поединка (исходная схема с GainNode).

import type { SoundAdapter } from "../core/rk86_sound_interface.js";
import type { SpeakerSynthStats } from "./speaker_synth.js";
import { SPEAKER_WORKLET_CODE } from "./speaker_worklet_code.js";

const CPU_FREQ = 1780000;

export class Sound implements SoundAdapter {
    audioCtx: AudioContext;
    node: AudioWorkletNode | null = null;
    pending: number[] = [];
    stats: SpeakerSynthStats = { underruns: 0, skips: 0 };
    closed = false;
    // Звук уже хоть раз шёл: значит, пользователь со страницей
    // взаимодействовал, и resume() после авто-suspend сработает без жеста.
    started = false;
    on_blocked_change?: (blocked: boolean) => void;

    constructor() {
        this.audioCtx = new AudioContext();
        // До первого действия пользователя браузер держит контекст в
        // состоянии suspended: resume() здесь сработает, только если звук
        // для сайта уже разрешён (настройки сайта, история воспроизведения).
        this.audioCtx.resume();
        this.audioCtx.onstatechange = () => {
            if (this.audioCtx.state === "running") this.started = true;
            this.on_blocked_change?.(this.blocked);
        };
        const workletUrl = URL.createObjectURL(new Blob([SPEAKER_WORKLET_CODE], { type: "text/javascript" }));
        this.audioCtx.audioWorklet
            .addModule(workletUrl)
            .then(() => {
                URL.revokeObjectURL(workletUrl);
                if (this.closed) return;
                const node = new AudioWorkletNode(this.audioCtx, "rk86-speaker", {
                    numberOfInputs: 0,
                    outputChannelCount: [1],
                    processorOptions: { cpuFreq: CPU_FREQ },
                });
                node.port.onmessage = (event: MessageEvent<SpeakerSynthStats>) => {
                    this.stats = event.data;
                };
                node.connect(this.audioCtx.destination);
                this.node = node;
            })
            .catch((error) => console.error(`звук: не удалось загрузить AudioWorklet: ${error}`));
    }

    get blocked(): boolean {
        return this.audioCtx.state !== "running";
    }

    unlock(): void {
        if (this.audioCtx.state === "suspended") this.audioCtx.resume();
    }

    out(level: number, cpu_ticks: number): void {
        this.pending.push(cpu_ticks, level);
    }

    sync(cpu_ticks: number): void {
        // браузер мог авто-suspend-нуть контекст в фоновой вкладке;
        // resume() после первого жеста уже не требует нового жеста. До
        // первого жеста не дёргаем: браузер ругался бы на каждый вызов.
        if (this.started && this.audioCtx.state === "suspended") this.audioCtx.resume();
        if (!this.node || this.audioCtx.state !== "running") {
            // Пока worklet грузится или звук ещё не разрешён, фронты не
            // копим: играть их всё равно поздно. Последний уровень
            // сохраняем; когда звук пойдёт, синтезатор перескочит к
            // текущему такту.
            if (this.pending.length > 2) this.pending.splice(0, this.pending.length - 2);
            return;
        }
        const edges = new Float64Array(this.pending);
        this.pending.length = 0;
        this.node.port.postMessage({ edges, now: cpu_ticks }, [edges.buffer]);
    }

    done(): void {
        this.closed = true;
        this.node?.disconnect();
        this.audioCtx.close();
    }
}
