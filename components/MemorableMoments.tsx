'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import styles from './MemorableMoments.module.css';
import { SplitText } from '@/components/motion/SplitText';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useIsMobile } from '@/hooks/useIsMobile';

export default function MemorableMoments() {
    const prefersReducedMotion = usePrefersReducedMotion();
    const isMobile = useIsMobile();

    const headerRef = useRef<HTMLElement>(null);
    const isHeaderInView = useInView(headerRef, { once: false, amount: 0.5 });

    const feedRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: feedRef,
        offset: ["start end", "end start"]
    });
    
    // Parallax styles for editorial depth (opposite movement)
    const imageY = useTransform(scrollYProgress, [0, 1], [-80, 80]);
    const contentY = useTransform(scrollYProgress, [0, 1], [60, -60]);

    return (
        <section className={styles.momentsRoot}>
            {/* HEADER */}
            <header className={styles.momentsHeader} ref={headerRef}>
                <h2 className={styles.momentsTitleSerif}>
                    <SplitText text="Memorable" type="words" delayOffset={0} />
                </h2>
                <div className={`${styles.headerLine} ${isHeaderInView ? styles.drawLine : styles.hideLine}`}></div>
                <h1 className={styles.momentsTitleSans}>
                    <SplitText text="Moments" type="chars" delayOffset={0.2} staggerScale={1.5} />
                </h1>
            </header>

            {/* ARTICLES FEED */}
            <div className={styles.articlesFeed} ref={feedRef}>

                {/* ARTICLE 1 — Large, Left-Aligned */}
                <article className={styles.article1}>
                    <motion.div 
                        className={styles.imageWrapper1} 
                        style={{ y: (prefersReducedMotion || isMobile) ? 0 : imageY }}
                    >
                        <Image
                            src="/let.jpg?v=2"
                            className={styles.articleImg4x5}
                            alt="Model draped in hand-woven Aso-Oke at a Lagos celebration"
                            width={800}
                            height={1000}
                        />
                    </motion.div>
                    <motion.div 
                        className={styles.contentWrapper1} 
                        style={{ y: (prefersReducedMotion || isMobile) ? 0 : contentY }}
                    >
                        <h3 className={styles.articleTitleLarge}>
                            <SplitText text="The Aso-Ebi Tradition: How Owambe House Is Redefining Matching Elegance in 2025" type="words" />
                        </h3>
                        <div className={styles.tagsContainer}>
                            <span className={styles.tag}>CULTURE &amp; TRADITION</span>
                            <span className={styles.tag}>ASO-EBI</span>
                            <span className={styles.tag}>LAGOS SOCIAL SCENE</span>
                            <span className={styles.tag}>EDITORIAL</span>
                            <span className={styles.tag}>STYLING</span>
                        </div>
                        <a href="#" className={styles.readBtn}>Read</a>
                    </motion.div>
                </article>

                {/* ARTICLE 2 — Smaller, Right-Aligned */}
                <article className={styles.article2}>
                    <div className={styles.article2Inner}>
                        <motion.div 
                            className={styles.imageWrapper2} 
                            style={{ y: (prefersReducedMotion || isMobile) ? 0 : imageY }}
                        >
                            <Image
                                src="/let2.png?v=2"
                                className={styles.articleImg3x4}
                                alt="Bridal party wearing coordinated Owambe House gele"
                                width={600}
                                height={800}
                            />
                        </motion.div>
                        <motion.div 
                            className={styles.contentWrapper2} 
                            style={{ y: (prefersReducedMotion || isMobile) ? 0 : contentY }}
                        >
                            <h3 className={styles.articleTitleSmall}>
                                <SplitText text="Gele Mastery: The Art of Tying the Perfect Head Wrap for Every Occasion" type="words" />
                            </h3>
                            <div className={styles.tagsContainer}>
                                <span className={styles.tag}>BRIDAL</span>
                                <span className={styles.tag}>STYLING GUIDE</span>
                                <span className={styles.tag}>CULTURE</span>
                            </div>
                            <a href="#" className={styles.readBtn}>Read</a>
                        </motion.div>
                    </div>
                </article>

                {/* ARTICLE 3 — Smaller, Left-Center Indented */}
                <article className={styles.article3}>
                    <div className={styles.article3Inner}>
                        <motion.div 
                            className={styles.imageWrapper2} 
                            style={{ y: (prefersReducedMotion || isMobile) ? 0 : imageY }}
                        >
                            <Image
                                src="/let.jpg?v=2"
                                className={styles.articleImg3x4}
                                alt="Traditional Yoruba fabric patterns at Lagos Fashion Week"
                                width={600}
                                height={800}
                            />
                        </motion.div>
                        <motion.div 
                            className={styles.contentWrapper2} 
                            style={{ y: (prefersReducedMotion || isMobile) ? 0 : contentY }}
                        >
                            <h3 className={styles.articleTitleSmall}>
                                <SplitText text="Inside Lagos Fashion Week: How Owambe House Stole the Show" type="words" />
                            </h3>
                            <div className={styles.tagsContainer}>
                                <span className={styles.tag}>FASHION WEEK</span>
                                <span className={styles.tag}>COLLECTIONS</span>
                                <span className={styles.tag}>EDITORIAL</span>
                            </div>
                            <a href="#" className={styles.readBtn}>Read</a>
                        </motion.div>
                    </div>
                </article>

            </div>
        </section>
    );
}
