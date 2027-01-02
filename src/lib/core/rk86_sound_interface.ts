export interface SoundAdapter {
    // 1-битный спикер: level = 0 или 1. cpu_ticks — время по часам звука
    // (SoundClock) в тактах, по которому адаптер сам строит audio-time.
    out(level: number, cpu_ticks: number): void;
    // Вызывается исполнителем в конце каждого кванта (кроме турбо) с
    // текущим тактом CPU: адаптер узнаёт, докуда дошло эмулируемое время,
    // даже если фронтов не было.
    sync?(cpu_ticks: number): void;
    done?(): void;
    // Браузер не даёт запустить звук до первого действия пользователя на
    // странице. unlock() вызывается из обработчика такого действия;
    // blocked — звук создан, но браузер его ещё не пустил;
    // on_blocked_change — уведомление об изменении blocked.
    unlock?(): void;
    blocked?: boolean;
    on_blocked_change?: (blocked: boolean) => void;
}
