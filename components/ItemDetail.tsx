"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./ItemDetail.module.css";

// Same exact data from the collection page for lookup (usually fetched via API)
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

type ProductMeta = {
    collection: string;
    tone: string;
    modelInfo: string;
    features: string;
    fit: string;
    care: string;
};

const productMetaByName: Record<string, ProductMeta> = {
    "ASO-EBI ELEGANCE": {
        collection: "OWAMBE EDIT 01",
        tone: "Champagne Blush",
        modelInfo: "Model is 5&apos;10\" and wears size Medium",
        features: "Beaded lace bodice with sculpted drape, layered tulle volume, and hand-finished floral appliques. Designed for high-celebration entrances.",
        fit: "Fitted through the upper body with a structured waist and dramatic floor-length sweep. Take your usual size for ceremony-ready shape.",
        care: "Dry clean only. Store hanging with breathable garment cover. Steam lightly from a distance before wear."
    },
    "LAGOS NIGHTS SEQUENCE": {
        collection: "OWAMBE EDIT 01",
        tone: "Midnight Wine",
        modelInfo: "Model is 5&apos;9\" and wears size Small",
        features: "Sequined base with sheer layered panels and tonal embellishment for movement under evening light. Cut for statement reception looks.",
        fit: "Close fit at bodice with relaxed fluidity from hip to hem. For a less sculpted shape, size up.",
        care: "Dry clean only. Do not machine wash. Avoid direct heat on embellished areas."
    },
    "GELE MASTERY STRUCTURE": {
        collection: "OWAMBE EDIT 01",
        tone: "Coral Dust",
        modelInfo: "Model is 5&apos;8\" and wears size Medium",
        features: "Structured celebration set with tailored body line, lightweight inner support, and clean finishing for modern Owambe styling.",
        fit: "True to size with a defined upper silhouette and comfortable movement through the lower section.",
        care: "Professional dry clean recommended. Keep away from rough surfaces to preserve weave and finish."
    },
    "IRO & BUBA REIMAGINED": {
        collection: "OWAMBE EDIT 01",
        tone: "Aso Oke Teal",
        modelInfo: "Model is 6&apos;0\" and wears size Large",
        features: "Contemporary Iro and Buba interpretation with refined panel work, ceremonial volume, and modern proportion balancing.",
        fit: "Relaxed through the frame with structured shoulder and clean drape. For a tighter finish, size down.",
        care: "Dry clean only. Press inside-out on low heat with protective cloth."
    }
};

export default function ItemDetail({ id }: { id: string }) {
    const [sizeModalOpen, setSizeModalOpen] = useState(false);
    const [openAccordions, setOpenAccordions] = useState<Record<number, boolean>>({});

    const product = products.find(p => p.id.toString() === id) || products[0];
    const meta = productMetaByName[product.name] ?? productMetaByName["ASO-EBI ELEGANCE"];

    // Setup document level scroll snap for the detailed images.
    // We also use data-lenis-prevent="true" on the imagesStack so Lenis ignores scroll events
    // within it, allowing native CSS scroll-snap to function correctly.
    useEffect(() => {
        document.documentElement.style.scrollSnapType = 'y mandatory';

        return () => {
            document.documentElement.style.scrollSnapType = '';
        };
    }, []);

    useEffect(() => {
        if (sizeModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [sizeModalOpen]);

    const toggleAccordion = (index: number) => {
        setOpenAccordions(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    return (
        <article className={styles.detailView}>
            {/* Left: Scrollable Images Stack */}
            <div className={styles.imagesStack} data-lenis-prevent="true">
                <div className={styles.detailImageWrapper}>
                    <Image
                        src={product.imgProduct}
                        className={styles.detailImage}
                        alt="Detail"
                        width={1000}
                        height={1250}
                        style={{ width: '100%', height: 'auto' }}
                        priority
                    />
                </div>
                <div className={styles.detailImageWrapper}>
                    <Image
                        src={product.imgModel}
                        className={styles.detailImage}
                        alt="Detail Alternative"
                        width={1000}
                        height={1250}
                        style={{ width: '100%', height: 'auto' }}
                    />
                </div>
            </div>

            {/* Right: Sticky Info Panel */}
            <div className={styles.infoPanel}>
                <div>
                    <div className={styles.breadcrumbs}>
                        <Link href="/collections" className={styles.breadcrumbLink}>Shop</Link>
                        <span>{'>'}</span>
                        <span>{meta.collection}</span>
                    </div>

                    <h1 className={styles.detailTitle}>{product.name}</h1>

                    {/* Color Swatches */}
                    <div style={{ marginBottom: '2rem' }}>
                        <span className={styles.swatchLabel}>{meta.tone}</span>
                        <div className={styles.swatches}>
                            <button className={`${styles.swatchBtn} ${styles.swatchSlash}`}></button>
                            <button className={`${styles.swatchBtn} ${styles.swatchActive}`}>
                                <div className={styles.swatchColor} style={{ backgroundColor: '#b5905d' }}></div>
                            </button>
                            <button className={styles.swatchBtn}>
                                <div className={styles.swatchColor} style={{ backgroundColor: '#3b5b63' }}></div>
                            </button>
                        </div>
                    </div>

                    {/* Add to Cart / Select Size */}
                    <div className={styles.actionButtons}>
                        <button onClick={() => setSizeModalOpen(true)} className={styles.sizeBtn}>
                            <span>Select a size</span>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                        </button>
                        <button className={styles.cartBtn}>
                            <span>ADD TO CART</span>
                            <span>{product.price.split(' ')[0]}</span>
                        </button>
                    </div>
                    <p className={styles.freeShipping}>You get free shipping on this item.</p>
                </div>

                {/* Bottom Details & Accordions */}
                <div style={{ width: '100%' }}>
                    <p className={styles.modelInfo}>{meta.modelInfo}</p>

                    <div className={styles.accordions}>
                        {/* Accordion 1 */}
                        <div className={styles.accordionItem}>
                            <button className={styles.accordionHeader} onClick={() => toggleAccordion(1)}>
                                <span>Features & Details</span>
                                <svg className={`${styles.accordionIcon} ${openAccordions[1] ? styles.accordionIconOpen : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                            </button>
                            <div className={`${styles.accordionContent} ${openAccordions[1] ? styles.accordionContentOpen : ''}`}>
                                <p className={styles.accordionText}>{meta.features}</p>
                            </div>
                        </div>

                        {/* Accordion 2 */}
                        <div className={styles.accordionItem}>
                            <button className={styles.accordionHeader} onClick={() => toggleAccordion(2)}>
                                <span>Size & Fit</span>
                                <svg className={`${styles.accordionIcon} ${openAccordions[2] ? styles.accordionIconOpen : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                            </button>
                            <div className={`${styles.accordionContent} ${openAccordions[2] ? styles.accordionContentOpen : ''}`}>
                                <p className={styles.accordionText}>{meta.fit}</p>
                            </div>
                        </div>

                        {/* Accordion 3 */}
                        <div className={styles.accordionItem}>
                            <button className={styles.accordionHeader} onClick={() => toggleAccordion(3)}>
                                <span>Product Care</span>
                                <svg className={`${styles.accordionIcon} ${openAccordions[3] ? styles.accordionIconOpen : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                            </button>
                            <div className={`${styles.accordionContent} ${openAccordions[3] ? styles.accordionContentOpen : ''}`}>
                                <p className={styles.accordionText}>{meta.care}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SIZE SLIDE-OUT MODAL */}
            <div className={`${styles.modal} ${sizeModalOpen ? styles.modalOpen : ''}`}>
                <div className={styles.modalBackdrop} onClick={() => setSizeModalOpen(false)}></div>

                <div className={styles.modalPanel}>
                    <div className={styles.modalHeader}>
                        <h2>Select a size</h2>
                        <button onClick={() => setSizeModalOpen(false)} className={styles.closeModalBtn}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
                        </button>
                    </div>

                    <div className={styles.modalBody}>
                        <ul className={styles.modalList}>
                            <li className={styles.modalListItem} onClick={() => setSizeModalOpen(false)} style={{ cursor: 'pointer' }}>
                                <span className={styles.sizeName}>XXsmall</span>
                                <span className={styles.sizeStatus} style={{ color: '#6b7280' }}>Only a few left</span>
                            </li>
                            <li className={`${styles.modalListItem} ${styles.disabled}`}>
                                <span className={styles.sizeName}>Xsmall</span>
                                <span className={styles.sizeStatus}>Sold out</span>
                            </li>
                            <li className={`${styles.modalListItem} ${styles.disabled}`}>
                                <span className={styles.sizeName}>Small</span>
                                <span className={styles.sizeStatus}>Sold out</span>
                            </li>
                            <li className={`${styles.modalListItem} ${styles.disabled}`}>
                                <span className={styles.sizeName}>Medium</span>
                                <span className={styles.sizeStatus}>Sold out</span>
                            </li>
                            <li className={`${styles.modalListItem} ${styles.disabled}`}>
                                <span className={styles.sizeName}>Large</span>
                                <span className={styles.sizeStatus}>Sold out</span>
                            </li>
                            <li className={styles.modalListItem} onClick={() => setSizeModalOpen(false)} style={{ cursor: 'pointer' }}>
                                <span className={styles.sizeName}>Xlarge</span>
                                <span className={styles.sizeStatus} style={{ color: '#6b7280' }}>Only a few left</span>
                            </li>
                        </ul>
                    </div>

                    <div className={styles.modalFooter}>
                        <span style={{ color: '#4b5563' }}>{meta.modelInfo}</span>
                        <button style={{ textDecoration: 'underline', textUnderlineOffset: '4px', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Size Guide</button>
                    </div>
                </div>
            </div>

            {/* FOUNDER'S NOTE - FULL WIDTH EDITORIAL BLOCK */}
            <section className={styles.foundersNote}>
                <div className={styles.noteContainer}>
                    <p className={styles.noteLabel}>A NOTE FROM THE FOUNDER</p>
                    <h2 className={styles.noteHeadline}>The fabric came first.</h2>

                    <div className={styles.noteBodyCol}>
                        <p className={styles.noteParagraph}>
                            A deep wine velvet layered with intricate lace and hand applied gold and burgundy beadwork. A heavy, textured and deliberate material. To enhance the beauty of both the velvet and lace, my aim was to give it structure. Placing the lace at both ends of my silhouette. At the top of my arms and bottom of my feet where it would compliment the lighter lace pattern.
                        </p>
                        <p className={styles.noteParagraph}>
                            For my introduction ceremony, I wanted presence, not noise. Sculpted lines. Precision in the drape. Controlled drama in the train.
                        </p>
                        <p className={styles.noteSignature}>
                            The first chapter of something I&apos;ve been developing quietly.
                        </p>
                    </div>
                </div>
            </section>
        </article>
    );
}
