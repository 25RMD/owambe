'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import styles from './SplashScreen.module.css';
import { getHeroReadyTarget, HERO_VIDEO_READY_EVENT, SPLASH_MAX_WAIT_MS, type HeroVideoReadyDetail } from '@/utils/assetReadiness';

export default function SplashScreen() {
    const [pct, setPct] = useState(0);
    const [pctTarget, setPctTarget] = useState(0);
    const [textVisible, setTextVisible] = useState(false);
    const [curtainsOpen, setCurtainsOpen] = useState(false);
    const [pctFaded, setPctFaded] = useState(false);
    const [isHydrated, setIsHydrated] = useState(false);
    const [hidden, setHidden] = useState(false);
    const hasRun = useRef(false);
    const pctValueRef = useRef({ value: 0 });
    const pctTweenRef = useRef<gsap.core.Tween | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const hydrationTimeout = window.setTimeout(() => setIsHydrated(true), 0);

        return () => {
            window.clearTimeout(hydrationTimeout);
        };
    }, []);

    useEffect(() => {
        if (!isHydrated) return;

        pctTweenRef.current?.kill();
        pctTweenRef.current = gsap.to(pctValueRef.current, {
            value: pctTarget,
            duration: 0.45,
            ease: 'power2.out',
            onUpdate: () => {
                setPct(Math.round(pctValueRef.current.value));
            },
        });

        return () => {
            pctTweenRef.current?.kill();
        };
    }, [isHydrated, pctTarget]);

    useEffect(() => {
        if (!isHydrated) return;
        if (hasRun.current) return;
        hasRun.current = true;

        // Check if splash has already been shown this session
        const hasShownSplash = sessionStorage.getItem('owambeSplashScreenShown');
        let hideTimeout: number | null = null;

        if (hasShownSplash) {
            hideTimeout = window.setTimeout(() => setHidden(true), 0);
            return () => {
                if (hideTimeout !== null) {
                    window.clearTimeout(hideTimeout);
                }
            };
        }

        const shouldWaitForHero = pathname === '/';
        const readyHeroVideos = new Set<number>();
        const heroReadyTarget = shouldWaitForHero ? getHeroReadyTarget(window.innerWidth) : 0;
        const weights = shouldWaitForHero
            ? { document: 20, fonts: 20, hero: 60 }
            : { document: 50, fonts: 50, hero: 0 };
        let documentReady = document.readyState === 'complete';
        let fontsReady = !('fonts' in document) || document.fonts.status === 'loaded';
        let startedReveal = false;
        const timeouts: number[] = [];

        const startRevealSequence = () => {
            if (startedReveal) {
                return;
            }

            startedReveal = true;
            sessionStorage.setItem('owambeSplashScreenShown', 'true');
            setPctTarget(100);
            timeouts.push(window.setTimeout(() => setTextVisible(true), 300));
            timeouts.push(window.setTimeout(() => setTextVisible(false), 1800));
            timeouts.push(window.setTimeout(() => {
                setCurtainsOpen(true);
                setPctFaded(true);
            }, 2400));
            timeouts.push(window.setTimeout(() => setHidden(true), 3600));
        };

        const updateProgress = () => {
            const heroProgress = heroReadyTarget === 0
                ? 1
                : Math.min(readyHeroVideos.size / heroReadyTarget, 1);
            const nextPct = Math.round(
                (documentReady ? weights.document : 0) +
                (fontsReady ? weights.fonts : 0) +
                (heroProgress * weights.hero)
            );

            setPctTarget((prev) => (nextPct > prev ? nextPct : prev));

            if (documentReady && fontsReady && heroProgress >= 1) {
                startRevealSequence();
            }
        };

        const handleReadyStateChange = () => {
            documentReady = document.readyState === 'complete';
            updateProgress();
        };

        const handleHeroVideoReady = (event: Event) => {
            const customEvent = event as CustomEvent<HeroVideoReadyDetail>;
            readyHeroVideos.add(customEvent.detail.index);
            updateProgress();
        };

        document.addEventListener('readystatechange', handleReadyStateChange);
        window.addEventListener(HERO_VIDEO_READY_EVENT, handleHeroVideoReady as EventListener);

        if (!fontsReady && 'fonts' in document) {
            document.fonts.ready.then(() => {
                fontsReady = true;
                updateProgress();
            });
        }

        updateProgress();
        const maxWaitTimeout = window.setTimeout(startRevealSequence, SPLASH_MAX_WAIT_MS);

        return () => {
            if (hideTimeout !== null) {
                window.clearTimeout(hideTimeout);
            }
            window.clearTimeout(maxWaitTimeout);
            timeouts.forEach((timeout) => window.clearTimeout(timeout));
            document.removeEventListener('readystatechange', handleReadyStateChange);
            window.removeEventListener(HERO_VIDEO_READY_EVENT, handleHeroVideoReady as EventListener);
        };
    }, [isHydrated, pathname]);

    if (!isHydrated) return null;

    return (
        <AnimatePresence>
            {!hidden && (
                <motion.div
                    className={styles.splashContainer}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeInOut' } }}
                >
                    {/* Left curtain */}
                    <motion.div
                        className={`${styles.curtain} ${styles.curtainLeft}`}
                        initial={{ x: '0%' }}
                        animate={{ x: curtainsOpen ? '-102%' : '0%' }}
                        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
                    />

                    {/* Right curtain */}
                    <motion.div
                        className={`${styles.curtain} ${styles.curtainRight}`}
                        initial={{ x: '0%' }}
                        animate={{ x: curtainsOpen ? '102%' : '0%' }}
                        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
                    />

                    {/* Center text */}
                    <div className={styles.centerText}>
                        <motion.span
                            className={styles.splashText}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: textVisible ? 1 : 0, y: textVisible ? 0 : 8 }}
                            transition={{ duration: 0.55, ease: 'easeOut' }}
                        >
                            owambe house
                        </motion.span>
                    </div>

                    {/* Percentage counter */}
                    <motion.div
                        className={styles.percentage}
                        animate={{ opacity: pctFaded ? 0 : 1, y: pctFaded ? 8 : 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                        {pct} %
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
