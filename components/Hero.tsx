'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';
import { SplitText } from '@/components/motion/SplitText';
import { useIsMobile } from '@/hooks/useIsMobile';
import { dispatchHeroVideoReady } from '@/utils/assetReadiness';

const modelsData = [
    { id: 1, look: "01", title: "THE OWAMBE", size: "172CM", top: null, bottom: "M", deg: "045°", products: ["GRAND AGBADA SET"], previewImg: "/let.jpg?v=2" },
    { id: 2, look: "02", title: "THE ASOEBI", size: "168CM", top: "S", bottom: "S", deg: "112°", products: ["WOVEN IRO", "BUBA TOP"], previewImg: "/let2.png?v=2" },
    { id: 3, look: "03", title: "THE GELE", size: "175CM", top: "L", bottom: null, deg: "090°", products: ["CEREMONIAL KAFTAN"], previewImg: "/let.jpg?v=2" },
    { id: 4, look: "04", title: "THE LAGOS", size: "180CM", top: "M", bottom: "M", deg: "180°", products: ["ANKARA JACKET", "TAILORED TROUSER"], previewImg: "/let2.png?v=2" },
    { id: 5, look: "05", title: "THE ABUJA", size: "165CM", top: null, bottom: "S", deg: "220°", products: ["LACE BOUBOU TOP", "FITTED PANT"], previewImg: "/let.jpg?v=2" },
    { id: 6, look: "06", title: "THE IBADAN", size: "170CM", top: "S", bottom: "S", deg: "212°", products: ["EMBELLISHED BUBA", "SOIREE SKIRT"], previewImg: "/let2.png?v=2" },
    { id: 7, look: "07", title: "THE ONDO", size: "172CM", top: "M", bottom: "M", deg: "135°", products: ["ADIRE SHIRT", "WOVEN TROUSER"], previewImg: "/let.jpg?v=2" },
    { id: 8, look: "08", title: "THE BENIN", size: "178CM", top: "L", bottom: "L", deg: "300°", products: ["CORAL COORD TOP", "PLEATED PANT"], previewImg: "/let2.png?v=2" },
    { id: 9, look: "09", title: "THE ENU", size: "169CM", top: "S", bottom: null, deg: "015°", products: ["CELEBRATION BODYSUIT"], previewImg: "/let.jpg?v=2" },
    { id: 10, look: "10", title: "THE ONDO II", size: "170CM", top: null, bottom: "1", deg: "348°", products: ["OJA WRAP DRESS", "GELE HEADPIECE"], previewImg: "/let2.png?v=2" },
    { id: 11, look: "11", title: "THE SURULERE", size: "174CM", top: "M", bottom: "M", deg: "190°", products: ["DAMASK SHIRT", "CULTURAL DENIM"], previewImg: "/let.jpg?v=2" }
];

const getOppositePreviewImg = (previewImg?: string) => {
    if (!previewImg) return undefined;
    return previewImg.includes('/let2.png') ? '/let.jpg?v=2' : '/let2.png?v=2';
};

function VideoScrubber({ video, previewImg }: { video: HTMLVideoElement | null, previewImg?: string }) {
    const cursorRef = useRef<HTMLDivElement>(null);
    const currentVideoRef = useRef<HTMLVideoElement | null>(null);

    useEffect(() => {
        currentVideoRef.current = video;
    }, [video]);

    useEffect(() => {
        const currentVideo = currentVideoRef.current;
        if (!currentVideo || !cursorRef.current) return;

        const updateProgress = () => {
            if (currentVideo.duration && cursorRef.current) {
                const prog = currentVideo.currentTime / currentVideo.duration;
                cursorRef.current.style.left = `${prog * 95}%`;
            }
        };

        updateProgress();
        currentVideo.addEventListener('loadedmetadata', updateProgress);
        currentVideo.addEventListener('timeupdate', updateProgress);
        currentVideo.addEventListener('seeking', updateProgress);
        currentVideo.addEventListener('seeked', updateProgress);

        return () => {
            currentVideo.removeEventListener('loadedmetadata', updateProgress);
            currentVideo.removeEventListener('timeupdate', updateProgress);
            currentVideo.removeEventListener('seeking', updateProgress);
            currentVideo.removeEventListener('seeked', updateProgress);
        };
    }, [video]);

    const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
        const currentVideo = currentVideoRef.current;
        if (!currentVideo || !currentVideo.duration) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const newProgress = Math.max(0, Math.min(1, clickX / rect.width));

        currentVideo.currentTime = newProgress * currentVideo.duration;
        if (cursorRef.current) {
            cursorRef.current.style.left = `${newProgress * 95}%`;
        }
    };

    return (
        <div className={styles.scrubberContainer} onPointerDown={handleScrub}>
            <div className={styles.scrubberFilmstrip}>
                {/* Repeat image to simulate frames */}
                {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className={styles.filmFrame}>
                        {previewImg && <Image src={previewImg} alt="" fill style={{ objectFit: 'cover', opacity: 0.6 }} />}
                    </div>
                ))}
            </div>

            {/* Sliding Selection Box */}
            <div
                ref={cursorRef}
                className={styles.scrubberCursor}
                style={{ left: '0%' }}
            />
        </div>
    );
}

export default function Hero() {
    const isMobile = useIsMobile();
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
    const touchStartRef = useRef<{ x: number; y: number } | null>(null);
    const touchStartedInScrubberRef = useRef(false);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
    const readyVideoIndicesRef = useRef(new Set<number>());
    const defaultFocusIndex = Math.floor((modelsData.length - 1) / 2);

    // Mirror state into a ref so the stable wheel listener can read it
    const activeIndexRef = useRef<number | null>(null);
    useEffect(() => {
        activeIndexRef.current = activeIndex;
    }, [activeIndex]);

    const isDetail = activeIndex !== null;
    const activeData = isDetail ? modelsData[activeIndex] : null;
    const scrubberPreviewImg = useMemo(
        () => getOppositePreviewImg(activeData?.previewImg),
        [activeData?.previewImg]
    );

    // To pass the video element safely without reading ref during render:
    const [activeVideo, setActiveVideo] = useState<HTMLVideoElement | null>(null);

    const priorityVideoIndices = useMemo(() => {
        if (activeIndex !== null) {
            const prevIndex = activeIndex > 0 ? activeIndex - 1 : modelsData.length - 1;
            const nextIndex = activeIndex < modelsData.length - 1 ? activeIndex + 1 : 0;

            if (isMobile) {
                return new Set([prevIndex, activeIndex, nextIndex]);
            }

            return new Set(
                [activeIndex - 1, activeIndex, activeIndex + 1]
                    .filter((index) => index >= 0 && index < modelsData.length)
            );
        }

        const priorityCount = isMobile ? 4 : 6;
        const focusIndex = hoveredIndex ?? defaultFocusIndex;
        const startIndex = Math.max(
            0,
            Math.min(modelsData.length - priorityCount, focusIndex - Math.floor(priorityCount / 2))
        );

        return new Set(
            Array.from({ length: priorityCount }, (_, offset) => startIndex + offset)
        );
    }, [activeIndex, defaultFocusIndex, hoveredIndex, isMobile]);

    useEffect(() => {
        if (isDetail && activeIndex !== null) {
            setActiveVideo(videoRefs.current[activeIndex]);
        } else {
            setActiveVideo(null);
        }
    }, [activeIndex, isDetail]);

    useEffect(() => {
        const syncPlayback = () => {
            const isDocumentVisible = document.visibilityState === 'visible';

            videoRefs.current.forEach((video, index) => {
                if (!video) return;

                const shouldPlay = isDocumentVisible && (activeIndex === null || priorityVideoIndices.has(index));

                if (shouldPlay) {
                    const playPromise = video.play();
                    if (playPromise) {
                        playPromise.catch(() => undefined);
                    }
                } else if (!video.paused) {
                    video.pause();
                }
            });
        };

        syncPlayback();
        document.addEventListener('visibilitychange', syncPlayback);

        return () => {
            document.removeEventListener('visibilitychange', syncPlayback);
        };
    }, [activeIndex, priorityVideoIndices]);

    const handleVideoMetadata = (index: number, video: HTMLVideoElement) => {
        if (!Number.isFinite(video.duration) || video.duration <= 0) {
            return;
        }

        const staggeredTime = (video.duration / modelsData.length) * index;
        if (Math.abs(video.currentTime - staggeredTime) > 0.01) {
            video.currentTime = staggeredTime;
        }
    };

    const handleVideoReady = (index: number) => {
        if (readyVideoIndicesRef.current.has(index)) {
            return;
        }

        readyVideoIndicesRef.current.add(index);
        dispatchHeroVideoReady({ index });
    };

    // Register wheel listener ONCE — reads activeIndex through the ref
    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            if (activeIndexRef.current === null) return;

            e.preventDefault();

            // Debounce: ignore wheel events during cooldown
            if (scrollTimeout.current) return;
            scrollTimeout.current = setTimeout(() => {
                scrollTimeout.current = null;
            }, 380);

            const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;

            if (delta > 20) {
                setActiveIndex(prev =>
                    prev !== null && prev < modelsData.length - 1 ? prev + 1 : prev
                );
            } else if (delta < -20) {
                setActiveIndex(prev =>
                    prev !== null && prev > 0 ? prev - 1 : prev
                );
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        return () => {
            window.removeEventListener('wheel', handleWheel);
            if (scrollTimeout.current) {
                clearTimeout(scrollTimeout.current);
                scrollTimeout.current = null;
            }
        };
    }, []); // Empty deps — stable listener, reads state through ref

    const handleHeroTouchStart = (event: React.TouchEvent<HTMLElement>) => {
        if (activeIndex === null) return;

        const target = event.target as HTMLElement | null;
        touchStartedInScrubberRef.current = Boolean(target?.closest(`.${styles.scrubberContainer}`));

        const touch = event.touches[0];
        if (!touch) return;

        touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleHeroTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
        if (activeIndex === null) return;

        if (touchStartedInScrubberRef.current) {
            touchStartedInScrubberRef.current = false;
            touchStartRef.current = null;
            return;
        }

        const start = touchStartRef.current;
        touchStartRef.current = null;
        if (!start) return;

        const touch = event.changedTouches[0];
        if (!touch) return;

        const deltaX = touch.clientX - start.x;
        const deltaY = touch.clientY - start.y;
        const swipeThreshold = 40;

        if (Math.abs(deltaX) < swipeThreshold || Math.abs(deltaX) < Math.abs(deltaY)) {
            return;
        }

        setActiveIndex((prev) => {
            if (prev === null) return prev;

            if (deltaX < 0) {
                return prev < modelsData.length - 1 ? prev + 1 : 0;
            }

            return prev > 0 ? prev - 1 : modelsData.length - 1;
        });
    };

    return (
        <section
            className={styles.heroContainer}
            onTouchStart={handleHeroTouchStart}
            onTouchEnd={handleHeroTouchEnd}
        >
            {/* Background click layer to return to collection */}
            <div className={styles.bgCanvas} onClick={() => setActiveIndex(null)} />

            {/* MAIN UI OVERLAYS */}
            <div className={styles.uiOverlay}>

                {/* TOP LEFT SECTION (Desktop) */}
                <div className={`${styles.uiTopLeft} ${styles.hideOnMobile}`}>
                    {/* Default Collection View Text */}
                    <div className={`${styles.uiCollectionText} ${!isDetail ? styles.fadeIn : styles.fadeOutLeft}`}>
                        <div className={styles.metaLabel}>COLLECTION 01 / 01</div>
                        <div className={styles.titleHuge}>
                            {(!isDetail) && <SplitText text="Collection" type="chars" delayOffset={0} staggerScale={1.5} />}
                        </div>
                        <div className={styles.statsRow}>
                            <div className={styles.statCol}>
                                <span>PRODUCTS</span>
                            </div>
                            <div className={styles.statCol}>
                                <span>14</span>
                            </div>
                        </div>
                    </div>

                    {/* Detailed Model View Text */}
                    <div className={`${styles.uiDetailText} ${isDetail ? styles.fadeIn : styles.fadeOutLeft}`}>
                        <div className={styles.metaLabel}>LOOK {activeData?.look} / 11</div>
                        <div className={styles.titleHugeDetail}>
                            {(isDetail && activeData) && <SplitText text={activeData.title} type="words" delayOffset={0} />}
                        </div>

                        {/* 360 Scrubber Simulation */}
                        <VideoScrubber video={activeVideo} previewImg={scrubberPreviewImg} />

                        {/* Model Stats */}
                        <div className={styles.statsCard}>
                            <div className={styles.statRow}><span>SIZE</span><span>{activeData?.size}</span></div>
                            {activeData?.top && (
                                <div className={styles.statRow}><span>TOP</span><span>{activeData.top}</span></div>
                            )}
                            {activeData?.bottom && (
                                <div className={styles.statRow}><span>BOTTOM</span><span>{activeData.bottom}</span></div>
                            )}
                        </div>
                    </div>
                </div>

                {/* BOTTOM BAR SECTION (Desktop) */}
                <div className={`${styles.uiBottomBar} ${styles.hideOnMobile}`}>
                    {/* Default Bottom Bar */}
                    <div className={`${styles.uiCollectionBottom} ${!isDetail ? styles.fadeIn : styles.fadeOut}`}>
                        <span>8 PIECES IN COLLECTION</span>
                        <span className={styles.dimmedText}>EXPLORE</span>
                    </div>

                    {/* Detailed Products Bar */}
                    <div className={`${styles.uiDetailBottom} ${isDetail ? styles.fadeIn : styles.fadeOut}`}>
                        {activeData?.products.map((prod, idx) => (
                            <div key={idx} className={styles.productItem}>
                                <div className={styles.productItemLeft}>
                                    <div className={styles.productIcon} />
                                    <span>{prod}</span>
                                </div>
                                <span className={styles.dimmedText}>VIEW</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* MOBILE UI OVERLAYS */}
                <div className={`${styles.mobileUiTop} ${styles.showOnMobile}`}>
                    <div className={styles.mobileLookSelector}>
                        {!isDetail ? (
                            <div className={styles.mobileCollectionLabel}>
                                <span>COLLECTION</span> <span className={styles.dimmedText}>01 / 01</span>
                            </div>
                        ) : (
                            <div className={styles.mobileLookLabel}>
                                <span>LOOK</span> <span className={styles.dimmedText}>{activeData?.look}/11</span>
                            </div>
                        )}
                        <div className={styles.mobileThumbnails}>
                            {/* Render based on calculated indices */}
                            {(() => {
                                let indices = [];
                                if (!isDetail) {
                                    // Collection view: show first 3 just for UI demo
                                    indices = [0];
                                } else {
                                    // Ensure safe indices
                                    const current = activeIndex!;
                                    const prev = current > 0 ? current - 1 : modelsData.length - 1;
                                    const next = current < modelsData.length - 1 ? current + 1 : 0;
                                    indices = [prev, current, next];
                                }

                                return indices.map((idx) => (
                                    <div
                                        key={idx}
                                        className={`${styles.thumbnail} ${isDetail && idx === activeIndex ? styles.thumbnailActive : ''}`}
                                        onClick={() => setActiveIndex(idx)}
                                    >
                                        {/* Mock images based on index to differentiate */}
                                        <Image
                                            src={idx % 2 === 0 ? "/let.jpg?v=2" : "/let2.png?v=2"}
                                            alt={`Look ${idx + 1}`}
                                            width={24}
                                            height={36}
                                            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                        />
                                    </div>
                                ));
                            })()}
                        </div>
                    </div>
                </div>

                <div className={`${styles.mobileUiBottom} ${styles.showOnMobile}`}>
                    {!isDetail ? (
                        <div className={`${styles.mobileBottomCard} ${styles.fadeIn}`}>
                            <div className={styles.mobileCollectionBanner}>
                                <span>8 PIECES IN COLLECTION</span>
                                <span className={styles.exploreText}>EXPLORE</span>
                            </div>
                        </div>
                    ) : (
                        <div className={`${styles.mobileBottomCard} ${styles.fadeIn}`}>
                            <div className={styles.mobileMetaText}>LOOK {activeData?.look} / 11</div>
                            <div className={styles.mobileTitleHuge}>{activeData?.title} <span className={styles.mobileDetailsToggle}>DETAILS +</span></div>

                            <div className={styles.mobileScrubberWrapper}>
                                <VideoScrubber video={activeVideo} previewImg={scrubberPreviewImg} />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* MODELS GALLERY LAYER */}
            <div className={styles.galleryContainer}>
                {modelsData.map((model, i) => {
                    const shouldAttachVideo = activeIndex === null || priorityVideoIndices.has(i);
                    const videoSrc = i % 2 === 0 ? '/showcase1.mp4' : '/showcase2.mp4';
                    const videoPreload = activeIndex === null
                        ? i === (hoveredIndex ?? defaultFocusIndex)
                            ? 'auto'
                            : 'metadata'
                        : i === activeIndex
                            ? 'auto'
                            : 'metadata';

                    // Default Desktop Values
                    let mLeft = '50%';
                    let mTop = '25%';
                    let mScale = '1';
                    let mOpacity = '1';
                    let mZ = '10';

                    if (activeIndex === null) {
                        // STATE 1: Default Collection View
                        if (!isMobile) {
                            // Desktop: Linear Layout (Restored)
                            const centerIndex = (modelsData.length - 1) / 2;
                            const spacing = 8; // vw
                            mLeft = `calc(50% + ${(i - centerIndex) * spacing}vw)`;
                            mTop = '50%';
                            mScale = '0.62';
                            mOpacity = '1';

                            // Hover interactions
                            if (hoveredIndex !== null) {
                                if (i !== hoveredIndex) mOpacity = '0.15';
                                else mScale = '0.72';
                            }
                        } else {
                            // Mobile: Circular or Linear? 
                            // Reference image 2 shows a circular layout for Collection View!
                            // So we apply circular layout on mobile too, but smaller radius.
                            
                            const total = modelsData.length;
                            const radius = 35; // vw (larger relative radius for mobile width)
                            const angle = (i / total) * 2 * Math.PI - (Math.PI / 2);
                            
                            mLeft = `calc(50% + ${radius * Math.cos(angle)}vw)`;
                            mTop = `calc(40% + ${radius * Math.sin(angle)}vw)`; // Shift circle up slightly on mobile
                            
                            mScale = '0.35'; // Smaller models
                            mOpacity = '1';
                        }

                    } else {
                        // STATE 2: Exploded Details View (Active Index Selected)
                        if (i === activeIndex) {
                            mLeft = '50%';
                            mTop = isMobile ? '40%' : '50%'; // Move up on mobile to clear bottom card
                            mScale = isMobile ? '0.95' : '2.2'; // Adjusted mobile scale to fit frame
                            mOpacity = '1';
                            mZ = '30';
                        } else {
                            if (isMobile) {
                                const prevIndex = activeIndex > 0 ? activeIndex - 1 : modelsData.length - 1;
                                const nextIndex = activeIndex < modelsData.length - 1 ? activeIndex + 1 : 0;

                                mTop = '42%';
                                mScale = '0.55';

                                if (i === prevIndex) {
                                    mLeft = '18%';
                                    mOpacity = '0.22';
                                    mZ = '6';
                                } else if (i === nextIndex) {
                                    mLeft = '82%';
                                    mOpacity = '0.22';
                                    mZ = '6';
                                } else {
                                    mLeft = '200%';
                                    mOpacity = '0';
                                    mZ = '1';
                                }
                            } else {
                                // Others fade out / move away
                                mLeft = i < activeIndex ? '-10%' : '110%';
                                mTop = '50%';
                                mScale = '0.9';
                                mOpacity = '0';
                                mZ = '1';

                                // Desktop: keep previous/next visible slightly
                                if (i === activeIndex - 1) {
                                    mLeft = '15%';
                                    mOpacity = '0.15';
                                    mZ = '5';
                                } else if (i === activeIndex + 1) {
                                    mLeft = '85%';
                                    mOpacity = '0.15';
                                    mZ = '5';
                                }
                            }
                        }
                    }

                    return (
                        <div
                            key={model.id}
                            className={styles.modelNode}
                            style={{
                                left: mLeft,
                                top: mTop,
                                transform: `translate(-50%, -50%) scale(${mScale})`,
                                opacity: mOpacity,
                                zIndex: mZ,
                            }}
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            onClick={(e) => { e.stopPropagation(); setActiveIndex(i); }}
                        >
                            {shouldAttachVideo ? (
                                <video
                                    ref={(el) => { videoRefs.current[i] = el; }}
                                    className={styles.modelVideo}
                                    src={videoSrc}
                                    poster={model.previewImg}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload={videoPreload}
                                    onLoadedMetadata={(e) => handleVideoMetadata(i, e.currentTarget)}
                                    onLoadedData={() => handleVideoReady(i)}
                                />
                            ) : null}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
