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

    constructor() {
        this.audioCtx = new AudioContext();
        this.audioCtx.resume();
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

    out(level: number, cpu_ticks: number): void {
        this.pending.push(cpu_ticks, level);
    }

    sync(cpu_ticks: number): void {
        // браузер мог авто-suspend-нуть контекст в фоновой вкладке;
        // resume() после первого жеста уже не требует нового жеста.
        if (this.audioCtx.state === "suspended") this.audioCtx.resume();
        if (!this.node) {
            // Пока worklet грузится, фронты не копим: играть их всё равно
            // поздно. Последний уровень сохраняем.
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
