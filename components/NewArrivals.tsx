'use client';

import React from 'react';
import Image from 'next/image';
import styles from './NewArrivals.module.css';

// Dummy data for 8 products (2 rows x 4 cols)
const products = [
    {
        id: 1,
        brand: 'OWAMBE HOUSE',
        name: 'Lagos Silk Shirt',
        price: '249,00 EUR',
        sizes: 'XS S M',
        image: '/let.jpg?v=2'
    },
    {
        id: 2,
        brand: 'OWAMBE HOUSE',
        name: 'Ibadan Wrap Skirt',
        price: '245,00 EUR',
        sizes: 'S M L',
        image: '/let2.png?v=2'
    },
    {
        id: 3,
        brand: 'OWAMBE HOUSE',
        name: 'Abuja Wide Leg',
        price: '189,00 EUR',
        sizes: 'XS S M',
        image: '/let.jpg?v=2'
    },
    {
        id: 4,
        brand: 'OWAMBE HOUSE',
        name: 'Kano Denim Bomber',
        price: '330,00 EUR',
        sizes: 'M L XL',
        image: '/let2.png?v=2'
    },
    {
        id: 5,
        brand: 'OWAMBE HOUSE',
        name: 'Enugu Pleated Dress',
        price: '295,00 EUR',
        sizes: 'S M',
        image: '/let.jpg?v=2'
    },
    {
        id: 6,
        brand: 'OWAMBE HOUSE',
        name: 'Benin Royal Top',
        price: '199,00 EUR',
        sizes: 'XS S M L',
        image: '/let2.png?v=2'
    },
    {
        id: 7,
        brand: 'OWAMBE HOUSE',
        name: 'Jos Linen Trousers',
        price: '215,00 EUR',
        sizes: 'S M L',
        image: '/let.jpg?v=2'
    },
    {
        id: 8,
        brand: 'OWAMBE HOUSE',
        name: 'Port Harcourt Vest',
        price: '175,00 EUR',
        sizes: 'M L',
        image: '/let2.png?v=2'
    }
];

export default function NewArrivals() {
    return (
        <section className={styles.section}>
            {/* Header */}
            <div className={styles.header}>
                <div className={styles.headerLeft}>
                    <span>NEW IN</span>
                </div>

                <div className={styles.headerRight}>
                    <span>1/3</span>
                    <div className={styles.navControls}>
                        <span>PREV</span>
                        <span>NEXT</span>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className={styles.grid}>
                {products.map((product) => (
                    <div key={product.id} className={styles.card}>
                        <div className={styles.imageContainer}>
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className={styles.productImage}
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            />
                            <div className={styles.plusButton}>+</div>
                            {/* Bookmark Icon SVG Placeholder */}
                            <svg className={styles.bookmarkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                            </svg>
                        </div>
                        <div className={styles.cardInfo}>
                            <span className={styles.brand}>{product.brand}</span>
                            <span className={styles.productName}>{product.name}</span>
                            <div className={styles.priceRow}>
                                <span className={styles.price}>{product.price}</span>
                                {product.sizes && <span className={styles.sizes}>{product.sizes}</span>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
