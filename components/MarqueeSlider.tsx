'use client';

import React, { useRef, useState, useEffect } from 'react';
import styles from './MarqueeSlider.module.css';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const textItems = [
    { text: "CULTURE IN EVERY THREAD", type: "bold" },
    { text: "✦", type: "separator" },
    { text: "WEAR THE STORY", type: "italic" },
    { text: "✦", type: "separator" },
    { text: "HONOUR TRADITION", type: "bold" },
    { text: "✦", type: "separator" },
    { text: "UNFORGETTABLE MOMENTS", type: "italic" },
    { text: "✦", type: "separator" },
    { text: "THE DESTINATION FOR OWAMBE", type: "bold" },
    { text: "✦", type: "separator" },
];

export default function MarqueeSlider() {
    const wrapperRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = usePrefersReducedMotion();
    const [isHovered, setIsHovered] = useState(false);
    const [isInView, setIsInView] = useState(true);
    const [isDocumentVisible, setIsDocumentVisible] = useState(true);

    const tween = useRef<gsap.core.Tween | null>(null);

    useEffect(() => {
        const element = wrapperRef.current;
        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        const handleVisibilityChange = () => {
            setIsDocumentVisible(document.visibilityState === 'visible');
        };

        handleVisibilityChange();
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    useGSAP(() => {
        if (prefersReducedMotion || !trackRef.current) return;
        
        // GSAP seamless loop on the track
        // The track has 2 identical groups, we animate it to move exactly -50% of its total width
        // which equals exactly the width of one group, then it resets instantly to 0.
        tween.current = gsap.to(trackRef.current, {
            xPercent: -50,
            ease: "none",
            duration: 30,
            repeat: -1,
        });

    }, { scope: wrapperRef, dependencies: [prefersReducedMotion] });

    useEffect(() => {
        if (!tween.current) return;
        if (isHovered || !isInView || !isDocumentVisible) {
            tween.current.pause();
        } else {
            tween.current.play();
        }
    }, [isDocumentVisible, isHovered, isInView]);

    const renderGroup = (isHidden = false) => (
        <div 
            className={styles.marqueeGroup} 
            aria-hidden={isHidden ? "true" : undefined}
        >
            {textItems.map((item, idx) => {
                if (item.type === 'separator') {
                    return <span key={idx} className={styles.separator}>{item.text}</span>;
                }
                if (item.type === 'italic') {
                    return <span key={idx} className={styles.textItalic}>{item.text}</span>;
                }
                return <span key={idx} className={styles.textBold}>{item.text}</span>;
            })}
        </div>
    );

    if (prefersReducedMotion) {
        return (
            <section className={styles.marqueeWrapper} ref={wrapperRef}>
                <div className={styles.marqueeTrack}>
                    <div className={styles.marqueeGroupStatic}>
                        <span className={styles.textBold}>CULTURE IN EVERY THREAD</span>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section 
            className={styles.marqueeWrapper} 
            ref={wrapperRef} 
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
        >
            <div className={styles.marqueeTrack} ref={trackRef}>
                {renderGroup(false)}
                {renderGroup(true)}
            </div>
        </section>
    );
}
