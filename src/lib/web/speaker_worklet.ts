// AudioWorklet-процессор спикера: принимает фронты от основного потока и
// отдаёт сэмплы, синтезированные SpeakerSynth. tools/build_speaker_worklet.ts
// собирает его в строку (src/lib/web/speaker_worklet_code.ts), которую
// sound.ts загружает через Blob URL.

import { SpeakerSynth } from "./speaker_synth.js";

declare const sampleRate: number;
declare function registerProcessor(name: string, processor: unknown): void;
declare class AudioWorkletProcessor {
    readonly port: MessagePort;
    constructor(options?: unknown);
}

interface SpeakerMessage {
    edges: Float64Array;
    now: number;
}

const STATS_INTERVAL_S = 1;

class SpeakerProcessor extends AudioWorkletProcessor {
    synth: SpeakerSynth;
    samplesSinceStats = 0;

    constructor(options: { processorOptions: { cpuFreq: number } }) {
        super();
        this.synth = new SpeakerSynth({ sampleRate, cpuFreq: options.processorOptions.cpuFreq });
        this.port.onmessage = (event: MessageEvent<SpeakerMessage>) => {
            this.synth.push(event.data.edges, event.data.now);
        };
    }

    process(_inputs: Float32Array[][], outputs: Float32Array[][]): boolean {
        const channels = outputs[0];
        if (!channels || channels.length === 0) return true;
        this.synth.render(channels[0]);
        for (let c = 1; c < channels.length; c++) channels[c].set(channels[0]);
        this.samplesSinceStats += channels[0].length;
        if (this.samplesSinceStats >= STATS_INTERVAL_S * sampleRate) {
            this.samplesSinceStats = 0;
            this.port.postMessage({ ...this.synth.stats });
        }
        return true;
    }
}

registerProcessor("rk86-speaker", SpeakerProcessor);
