// The clock of the sound: the time the DMA takes from the CPU, spread evenly
// over the frame.
//
// On the hardware the DMA stops the CPU in bursts, in the middle of the
// speaker's pulses too, so equal pulses come out unequal and a clean tone
// turns hoarse. Here a tone lasts as long and has the same average pitch as on
// the hardware, but stays clean. Only the sound uses this clock: the CPU, the
// screen and the tape run with the real stops.
export class SoundClock {
    // Sound time = base_time + (CPU ticks - base_cpu) * rate.
    private base_time = 0;
    private base_cpu = 0;
    private rate = 1;
    // total_ticks at the start of the frame.
    private frame_total = 0;

    // The correction a frame may get, as a part of its length: too little to
    // hear as a change of pitch.
    static MAX_CORRECTION = 0.005;

    at(cpu_ticks: number): number {
        return this.base_time + (cpu_ticks - this.base_cpu) * this.rate;
    }

    // A frame starts: the next one runs at the average speed of the last.
    frame(total_ticks: number, cpu_ticks: number): void {
        const length = total_ticks - this.frame_total;
        const ran = cpu_ticks - this.base_cpu;
        const error = total_ticks - this.at(cpu_ticks);
        this.frame_total = total_ticks;
        if (length <= 0 || ran <= 0 || Math.abs(error) > length) {
            this.base_time = total_ticks;
            this.rate = 1;
        } else {
            this.base_time = this.at(cpu_ticks);
            const limit = SoundClock.MAX_CORRECTION;
            this.rate = (length / ran) * (1 + Math.max(-limit, Math.min(limit, error / length)));
        }
        this.base_cpu = cpu_ticks;
    }
}
