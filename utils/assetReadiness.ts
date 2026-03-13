export const HERO_VIDEO_READY_EVENT = 'owambe:hero-video-ready';
export const SPLASH_MAX_WAIT_MS = 10000;

export interface HeroVideoReadyDetail {
    index: number;
}

export function getHeroReadyTarget(viewportWidth: number) {
    return viewportWidth <= 768 ? 4 : 6;
}

export function dispatchHeroVideoReady(detail: HeroVideoReadyDetail) {
    if (typeof window === 'undefined') {
        return;
    }

    window.dispatchEvent(new CustomEvent<HeroVideoReadyDetail>(HERO_VIDEO_READY_EVENT, { detail }));
}
