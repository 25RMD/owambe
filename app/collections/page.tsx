"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Collections.module.css";

// 1. DATA: Dummy Products Array with Owambe House names mapping
const products = [
    {
        id: 1, name: "ASO-EBI ELEGANCE", price: "$599 USD", badge: "A FEW LEFT",
        imgProduct: "/let.jpg?v=2",
        imgModel: "/let2.png?v=2"
    },
    {
        id: 2, name: "ASO-EBI ELEGANCE", price: "$599 USD", badge: null,
        imgProduct: "/let2.png?v=2",
        imgModel: "/let.jpg?v=2"
    },
    {
        id: 3, name: "LAGOS NIGHTS SEQUENCE", price: "$787 USD", badge: "A FEW LEFT",
        imgProduct: "/let.jpg?v=2",
        imgModel: "/let2.png?v=2"
    },
    {
        id: 4, name: "LAGOS NIGHTS SEQUENCE", price: "$787 USD", badge: null,
        imgProduct: "/let2.png?v=2",
        imgModel: "/let.jpg?v=2"
    },
    {
        id: 5, name: "GELE MASTERY STRUCTURE", price: "$213 USD", badge: null,
        imgProduct: "/let.jpg?v=2",
        imgModel: "/let2.png?v=2"
    },
    {
        id: 6, name: "GELE MASTERY STRUCTURE", price: "$213 USD", badge: "SOLD OUT",
        imgProduct: "/let2.png?v=2",
        imgModel: "/let.jpg?v=2"
    },
    {
        id: 7, name: "IRO & BUBA REIMAGINED", price: "$450 USD", badge: null,
        imgProduct: "/let.jpg?v=2",
        imgModel: "/let2.png?v=2"
    },
    {
        id: 8, name: "GELE MASTERY STRUCTURE", price: "$213 USD", badge: null,
        imgProduct: "/let2.png?v=2",
        imgModel: "/let.jpg?v=2"
    }
];

export default function CollectionsPage() {
    const [viewMode, setViewMode] = useState<'product' | 'model'>('product');

    return (
        <main className={`${styles.bgF7} ${styles.collectionContainer}`}>

            {/* VIEW 1: COLLECTION LIST */}
            <section className='block'>

                {/* Collection Header */}
                <div className={styles.header}>
                    <h2 className={styles.headerTitle}>Shop All</h2>
                    <div className={styles.headerLinks}>
                        <span className={styles.headerLink}>WOMENSWEAR</span>
                        <span className={styles.headerLink}>MENSWEAR</span>
                        <span className={styles.headerLink}>ACCESSORIES</span>
                    </div>
                </div>

                {/* Sticky Filter Bar */}
                <div className={styles.filterBar}>
                    <button className={styles.filterBtn}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                            <circle cx="8" cy="6" r="2" fill="currentColor" />
                            <circle cx="16" cy="12" r="2" fill="currentColor" />
                            <circle cx="10" cy="18" r="2" fill="currentColor" />
                        </svg>
                        Filters
                    </button>

                    <span className={styles.filterCenter}>272 products</span>

                    <div className={styles.filterRight}>
                        <div className={styles.gridIcons}>
                            <button className={styles.gridIconActive}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <rect x="3" y="3" width="7" height="7" />
                                    <rect x="14" y="3" width="7" height="7" />
                                    <rect x="3" y="14" width="7" height="7" />
                                    <rect x="14" y="14" width="7" height="7" />
                                </svg>
                            </button>
                            <button className={styles.gridIcon}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <rect x="2" y="2" width="5" height="5" />
                                    <rect x="9.5" y="2" width="5" height="5" />
                                    <rect x="17" y="2" width="5" height="5" />
                                    <rect x="2" y="9.5" width="5" height="5" />
                                    <rect x="9.5" y="9.5" width="5" height="5" />
                                    <rect x="17" y="9.5" width="5" height="5" />
                                    <rect x="2" y="17" width="5" height="5" />
                                    <rect x="9.5" y="17" width="5" height="5" />
                                    <rect x="17" y="17" width="5" height="5" />
                                </svg>
                            </button>
                        </div>

                        <div className={styles.viewToggles}>
                            <button
                                className={`${styles.viewToggle} ${viewMode === 'product' ? styles.viewToggleActive : ''}`}
                                onClick={() => setViewMode('product')}
                            >
                                Product
                            </button>
                            <button
                                className={`${styles.viewToggle} ${viewMode === 'model' ? styles.viewToggleActive : ''}`}
                                onClick={() => setViewMode('model')}
                            >
                                Model
                            </button>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                <div className={styles.productGrid}>
                    {products.map(p => (
                        <Link href={`/collections/${p.id}`} key={p.id} className={styles.productCard} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div className={styles.productImageWrapper}>
                                {p.badge && <div className={styles.badge}>{p.badge}</div>}
                                <Image
                                    src={viewMode === 'product' ? p.imgProduct : p.imgModel}
                                    className={styles.productImage}
                                    alt={p.name}
                                    fill
                                    sizes="(max-width: 768px) 50vw, 33vw"
                                    style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
                                />
                            </div>
                            <div className={styles.productInfo}>
                                <p className={styles.productName}>{p.name}</p>
                                <p className={styles.productPrice}>{p.price}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
