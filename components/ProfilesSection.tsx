'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './ProfilesSection.module.css';
import { SplitText } from '@/components/motion/SplitText';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useIsMobile } from '@/hooks/useIsMobile';

interface Stat {
    label: string;
    value: string;
}

interface ProfileProps {
    name: string;
    reach: string;
    imageSrc: string;
    featured?: boolean;
    stats: Stat[];
}

function ProfileCard({ name, reach, imageSrc, featured, stats }: ProfileProps) {
    return (
        <div className={styles.profileCard}>
            <div className={styles.profileCardHeader}>
                <h3 className={styles.profileName}>{name}</h3>
                <div className={styles.profileStat}>
                    <span>Social Reach</span><br />
                    <span>{reach}</span>
                </div>
            </div>
            <div className={styles.imageWrapper}>
                <Image
                    src={imageSrc}
                    className={featured ? styles.profileImageFeatured : styles.profileImage}
                    alt={name}
                    width={600}
                    height={featured ? 825 : 750}
                    style={{ objectFit: 'cover' }}
                />
                <div className={styles.imageOverlay}>
                    <div className={styles.overlayTop}>
                        <div className={styles.overlayLeft}>
                            {stats.map((s, i) => <span key={i}>{s.label}</span>)}
                        </div>
                        <div className={styles.overlayRight}>
                            {stats.map((s, i) => <span key={i}>{s.value}</span>)}
                        </div>
                    </div>
                    <button className={styles.castBtn}>
                        ADD TO CART
                        <span>+</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function ProfilesSection() {
    const prefersReducedMotion = usePrefersReducedMotion();
    const isMobile = useIsMobile();

    const headerRef = useRef<HTMLElement>(null);
    const isHeaderInView = useInView(headerRef, { once: false, amount: 0.5 });

    // Parallax refs
    const gridRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: gridRef,
        offset: ["start end", "end start"]
    });
    
    // Editorial motion: strong y translation
    const leftColY = useTransform(scrollYProgress, [0, 1], [-50, 150]);
    const centerColY = useTransform(scrollYProgress, [0, 1], [150, -100]);
    const rightColY = useTransform(scrollYProgress, [0, 1], [-80, 120]);

    // Steps Parallax
    const stepsRef = useRef<HTMLElement>(null);
    const { scrollYProgress: stepsScrollProgress } = useScroll({
        target: stepsRef,
        offset: ["start end", "end start"]
    });

    const step1Y = useTransform(stepsScrollProgress, [0, 1], [-25, 25]);
    const step2Y = useTransform(stepsScrollProgress, [0, 1], [-50, 50]);
    const step3Y = useTransform(stepsScrollProgress, [0, 1], [-100, 100]);

    return (
        <div className={styles.profilesRoot}>

            {/* SECTION 1: FEATURED PROFILES HEADER */}
            <section className={styles.profilesHeader} ref={headerRef}>
                <div className={styles.profilesHeaderInner}>
                    <h2 className={styles.featuredTitle}>
                        <SplitText text="Featured" type="words" delayOffset={0} />
                    </h2>
                    <div className={`${styles.headerLine} ${isHeaderInView ? styles.drawLine : styles.hideLine}`}></div>
                    <h1 className={styles.profilesTitle}>
                        <SplitText text="Faces" type="chars" delayOffset={0.2} staggerScale={1.5} />
                    </h1>
                </div>
            </section>

            {/* SECTION 2: PROFILES GRID (3 COLUMNS) */}
            <section className={styles.profilesGrid} ref={gridRef}>
                
                {/* COLUMN 1: LEFT */}
                <motion.div 
                    className={styles.gridColumn} 
                    style={{ y: (prefersReducedMotion || isMobile) ? 0 : leftColY }}
                >
                    <ProfileCard 
                        name="Chloe Christian"
                        reach="374.6K"
                        imageSrc="/let.jpg?v=2"
                        stats={[
                            { label: 'INSTAGRAM', value: '150K' },
                            { label: 'TIKTOK', value: '224.6K' }
                        ]}
                    />
                    <ProfileCard 
                        name="Cindy Cournoyer"
                        reach="297K"
                        imageSrc="/let.jpg?v=2"
                        stats={[
                            { label: 'INSTAGRAM', value: '200K' },
                            { label: 'YOUTUBE', value: '97K' }
                        ]}
                    />
                    <ProfileCard 
                        name="Rachel Levin"
                        reach="22.8M"
                        imageSrc="/let.jpg?v=2"
                        stats={[
                            { label: 'INSTAGRAM', value: '3.8M' },
                            { label: 'TIKTOK', value: '19M' }
                        ]}
                    />
                </motion.div>

                {/* COLUMN 2: CENTER */}
                <motion.div 
                    className={styles.gridColumnCenter} 
                    style={{ y: (prefersReducedMotion || isMobile) ? 0 : centerColY }}
                >
                    <ProfileCard 
                        name="Ashten Barnes"
                        reach="450.7K"
                        imageSrc="/let2.png?v=2"
                        featured={true}
                        stats={[
                            { label: 'INSTAGRAM', value: '102K' },
                            { label: 'TIKTOK', value: '348.7K' }
                        ]}
                    />
                    
                    {/* Center text block */}
                    <div className={styles.profileTextBlock}>
                        <p className={styles.profileTextContent}>
                            Owambe House crafts career-defining styles that turn individuality into sustained success.
                        </p>
                    </div>

                    <ProfileCard 
                        name="Ashley Benson"
                        reach="24.4M"
                        imageSrc="/let2.png?v=2"
                        featured={true}
                        stats={[
                            { label: 'INSTAGRAM', value: '24.4M' }
                        ]}
                    />
                </motion.div>

                {/* COLUMN 3: RIGHT */}
                <motion.div 
                    className={styles.gridColumn} 
                    style={{ y: (prefersReducedMotion || isMobile) ? 0 : rightColY }}
                >
                    <ProfileCard 
                        name="Milly Keurna"
                        reach="3.8K"
                        imageSrc="/let.jpg?v=2"
                        stats={[
                            { label: 'INSTAGRAM', value: '3.8K' }
                        ]}
                    />
                    <ProfileCard 
                        name="Shina Novalinga"
                        reach="6.7M"
                        imageSrc="/let2.png?v=2"
                        stats={[
                            { label: 'INSTAGRAM', value: '2.3M' },
                            { label: 'TIKTOK', value: '4.4M' }
                        ]}
                    />
                    <ProfileCard 
                        name="Alycea Adams"
                        reach="1.3M"
                        imageSrc="/let.jpg?v=2"
                        stats={[
                            { label: 'INSTAGRAM', value: '1.3M' }
                        ]}
                    />
                </motion.div>

            </section>

            {/* SECTION 3: CTA */}
            <section className={styles.ctaSection}>
                <h2 className={styles.ctaTitle}>
                    <SplitText text="Dress Your" type="words" />
                    <SplitText text="Celebration" type="words" delayOffset={0.1} />
                </h2>
                <p className={styles.ctaBody}>
                    Every owambe deserves an outfit that tells a story. Browse our curated collections of Aso-Ebi, Agbada, and occasion wear — and find the piece that makes your celebration unforgettable.
                </p>
                <Link href="/collections" className={styles.ctaBtn}>Shop the Collection</Link>
            </section>

            {/* SECTION 4: STEPS */}
            <section className={styles.stepsSection} ref={stepsRef}>
                <div className={styles.stepsGrid}>
                    <motion.div 
                        className={styles.stepCard}
                        style={{ y: (prefersReducedMotion || isMobile) ? 0 : step1Y }}
                    >
                        <div>
                            <p className={styles.stepNumber}>One</p>
                            <h4 className={styles.stepTitle}>
                                <SplitText text="Choose Your" type="words" /><br />
                                <SplitText text="Look" type="words" delayOffset={0.1} />
                            </h4>
                        </div>
                        <p className={styles.stepBody}>Browse our curated celebration-wear and handpick the piece that speaks to your occasion — from bridal asoebi to grand agbada.</p>
                    </motion.div>
                    <motion.div 
                        className={`${styles.stepCard} ${styles.stepCardMid}`}
                        style={{ y: (prefersReducedMotion || isMobile) ? 0 : step2Y }}
                    >
                        <div>
                            <p className={styles.stepNumber}>Two</p>
                            <h4 className={styles.stepTitle}>
                                <SplitText text="Order &" type="words" /><br />
                                <SplitText text="Customise" type="words" delayOffset={0.1} />
                            </h4>
                        </div>
                        <p className={styles.stepBody}>Select your fabric, colour, and sizing. Our team reviews every order to ensure a perfect, tailored fit for your celebration.</p>
                    </motion.div>
                    <motion.div 
                        className={`${styles.stepCard} ${styles.stepCardLow}`}
                        style={{ y: (prefersReducedMotion || isMobile) ? 0 : step3Y }}
                    >
                        <div>
                            <p className={styles.stepNumber}>Three</p>
                            <h4 className={styles.stepTitle}>
                                <SplitText text="Wear the" type="words" /><br />
                                <SplitText text="Story" type="words" delayOffset={0.1} />
                            </h4>
                        </div>
                        <p className={styles.stepBody}>Receive your piece and step into the room ready — dressed in a garment that carries culture, craft, and celebration in every thread.</p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
