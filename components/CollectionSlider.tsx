'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './CollectionSlider.module.css';

// Mock data for the collections
const collections = [
    {
        id: 1,
        title: 'Aso-Ebi Elegance',
        year: '2025',
        status: 'Available',
        image: null,
    },
    {
        id: 2,
        title: 'Gele Mastery',
        year: '2024',
        status: 'Out of Sale',
        image: null,
    },
    {
        id: 3,
        title: 'Lagos Nights',
        year: '2024',
        status: 'Available',
        image: null,
    }
];

export default function CollectionSlider() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className={`${styles.section} section`}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className="title-lg">Curated<br /><span className="font-serif highlight">Collections</span></h2>
                    <Link href="/collections" className="btn-outline">View All</Link>
                </div>

                <div className={styles.slider}>
                    {collections.map((item, index) => (
                        <Link
                            href={`/collections/${item.id}`}
                            key={item.id}
                            className={styles.card}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <div className={styles.imageWrapper}>
                                {hoveredIndex !== index && item.status === 'Out of Sale' && (
                                    <div className={styles.badge}>Out of Sale</div>
                                )}

                                {/* Fallback pattern for when no image is available */}
                                <div className={styles.placeholderPattern} />

                                {/* 
                  Add actual next/image when assets are available:
                  <Image src={item.image} alt={item.title} fill className={styles.image} />
                */}
                            </div>

                            <div className={styles.cardInfo}>
                                <div className={styles.cardHeader}>
                                    <h3 className="title-md">{item.title}</h3>
                                    <span className="text-caption">{item.year}</span>
                                </div>
                                <div className={styles.cardFooter}>
                                    <span className={styles.exploreText}>Explore Series</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
