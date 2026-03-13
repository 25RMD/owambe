export const SPLASH_MAX_WAIT_MS = 10000;

export interface HeroVideoReadyDetail {
    index: number;
}

export function getHeroReadyTarget(viewportWidth: number) {
    return viewportWidth <= 768 ? 4 : 6;
}

// Module-level registry — survives regardless of when SplashScreen mounts/registers.
// Events fired before the listener attaches are captured and replayed on subscribe.
const _readyIndices = new Set<number>();
const _subscribers: Array<(count: number) => void> = [];

export function dispatchHeroVideoReady(detail: HeroVideoReadyDetail) {
    if (typeof window === 'undefined') return;
    if (_readyIndices.has(detail.index)) return;
    _readyIndices.add(detail.index);
    const count = _readyIndices.size;
    _subscribers.forEach(fn => fn(count));
}

/**
 * Subscribe to hero video readiness updates.
 * The callback is called immediately with the current count so late subscribers
 * always start from the real current state.
 * Returns an unsubscribe function.
 */
export function subscribeHeroReadiness(cb: (count: number) => void): () => void {
    _subscribers.push(cb);
    cb(_readyIndices.size); // immediate replay of current state
    return () => {
        const i = _subscribers.indexOf(cb);
        if (i !== -1) _subscribers.splice(i, 1);
    };
}

/** Reset registry between test runs or hard navigations if needed. */
export function resetHeroReadiness() {
    _readyIndices.clear();
}
