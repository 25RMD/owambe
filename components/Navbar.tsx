'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import styles from './Navbar.module.css';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [topBarCollapsed, setTopBarCollapsed] = useState(false);
    const [navHidden, setNavHidden] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isShopHovered, setIsShopHovered] = useState(false);
    const [currentMsgIndex, setCurrentMsgIndex] = useState(0);
    const [isFading, setIsFading] = useState(false);
    const lastScrollY = useRef(0);
    const topBarCollapsedRef = useRef(false);
    const navHiddenRef = useRef(false);
    const pathname = usePathname();

    const messages = [
        {
            text: "WORLDWIDE SHIPPING AVAILABLE",
            linkText: "WORLDWIDE SHIPPING AVAILABLE",
            link: "/collections"
        },
        {
            text: "Experience Owambe House. Book a consultation.",
            linkText: "Book a consultation.",
            link: "/book"
        },
        {
            text: "New styles added. Shop the latest.",
            linkText: "Shop the latest.",
            link: "/collections"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setIsFading(true);
            setTimeout(() => {
                setCurrentMsgIndex((prev) => (prev + 1) % messages.length);
                setIsFading(false);
            }, 500); // Wait for fade out
        }, 5000);

        return () => clearInterval(interval);
    }, [messages.length]);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const nextTopBarCollapsed = currentScrollY > 10;

            if (nextTopBarCollapsed !== topBarCollapsedRef.current) {
                topBarCollapsedRef.current = nextTopBarCollapsed;
                setTopBarCollapsed(nextTopBarCollapsed);
            }

            let nextNavHidden = false;

            if (pathname === '/collections') {
                if (currentScrollY > 80) {
                    nextNavHidden = currentScrollY > lastScrollY.current;
                }
            }

            if (nextNavHidden !== navHiddenRef.current) {
                navHiddenRef.current = nextNavHidden;
                setNavHidden(nextNavHidden);
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [pathname]);

    // Close menu on route change
    useEffect(() => {
        const closeMenuTimeout = window.setTimeout(() => setMobileMenuOpen(false), 0);
        return () => window.clearTimeout(closeMenuTimeout);
    }, [pathname]);

    return (
        <>
            <header
                className={styles.header}
                style={{ transform: navHidden ? 'translateY(-100%) translateZ(0)' : 'translateY(0) translateZ(0)' }}
            >
                {/* ANNOUNCEMENT BAR */}
                <div className={`${styles.topBar} ${topBarCollapsed ? styles.topBarCollapsed : ''}`}>
                    <div className={`${styles.topBarContent} ${isFading ? styles.fadeOut : styles.fadeIn}`}>
                        <span className={styles.topBarText}>
                            {(() => {
                                const msg = messages[currentMsgIndex];
                                const parts = msg.text.split(msg.linkText);
                                if (parts.length === 2) {
                                    return (
                                        <>
                                            {parts[0]}
                                            <Link href={msg.link} className={styles.topBarLink}>
                                                {msg.linkText}
                                            </Link>
                                            {parts[1]}
                                        </>
                                    );
                                }
                                return (
                                    <Link href={msg.link} className={styles.topBarLink}>
                                        {msg.text}
                                    </Link>
                                );
                            })()}
                        </span>
                    </div>
                    <div className={styles.topBarRight}>
                        <span>LANGUAGE: EN</span>
                        <div className={styles.topBarDivider}></div>
                        <span>SHIPPING: NG</span>
                    </div>
                </div>

                {/* MAIN NAVBAR */}
                <nav className={styles.nav}>
                    {/* Left Links — hidden on mobile */}
                    <div className={styles.navLeft}>
                        <Link href="/collections" className={styles.navLink}>NEW IN</Link>
                        <div 
                            className={styles.shopLinkWrapper}
                            onMouseEnter={() => setIsShopHovered(true)}
                            onMouseLeave={() => setIsShopHovered(false)}
                        >
                            <Link href="/collections" className={styles.navLink}>SHOP</Link>
                            
                            {/* MEGA MENU */}
                            <div className={`${styles.megaMenu} ${isShopHovered ? styles.megaMenuOpen : ''}`}>
                                <div className={styles.megaMenuInner}>
                                    <div className={styles.megaMenuColumn}>
                                        <Link href="/collections" className={styles.megaMenuTitle}>Shop All</Link>
                                        <Link href="/collections" className={styles.megaMenuTitle}>New Arrivals</Link>
                                        <Link href="/collections" className={styles.megaMenuTitle}>Best Sellers</Link>
                                        <Link href="/collections" className={styles.megaMenuTitle}>Gift Card</Link>
                                    </div>
                                    <div className={styles.megaMenuColumn}>
                                        <h4 className={styles.megaMenuSubtitle}>WOMENSWEAR</h4>
                                        <Link href="/collections/aso-ebi" className={styles.megaMenuLink}>Aso-Ebi</Link>
                                        <Link href="/collections/iro-buba" className={styles.megaMenuLink}>Iro & Buba</Link>
                                        <Link href="/collections/lace" className={styles.megaMenuLink}>Lace Fabrics</Link>
                                        <Link href="/collections/geles" className={styles.megaMenuLink}>Geles & Headwraps</Link>
                                        <Link href="/collections/ready-to-wear" className={styles.megaMenuLink}>Ready to Wear</Link>
                                    </div>
                                    <div className={styles.megaMenuColumn}>
                                        <h4 className={styles.megaMenuSubtitle}>MENSWEAR</h4>
                                        <Link href="/collections/agbada" className={styles.megaMenuLink}>Agbada Sets</Link>
                                        <Link href="/collections/kaftans" className={styles.megaMenuLink}>Kaftans</Link>
                                        <Link href="/collections/senators" className={styles.megaMenuLink}>Senators</Link>
                                        <Link href="/collections/caps" className={styles.megaMenuLink}>Caps (Fila)</Link>
                                    </div>
                                    <div className={styles.megaMenuColumn}>
                                        <h4 className={styles.megaMenuSubtitle}>ACCESSORIES</h4>
                                        <Link href="/collections/beads" className={styles.megaMenuLink}>Coral Beads</Link>
                                        <Link href="/collections/hand-fans" className={styles.megaMenuLink}>Hand Fans</Link>
                                        <Link href="/collections/shoes-bags" className={styles.megaMenuLink}>Shoes & Bags</Link>
                                        <Link href="/collections/staffs" className={styles.megaMenuLink}>Staffs</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Link href="/about" className={styles.navLink}>ARCHIVE</Link>
                    </div>

                    {/* MEGA MENU OVERLAY */}
                    <div className={`${styles.megaMenuOverlay} ${isShopHovered ? styles.megaMenuOverlayOpen : ''}`} />

                    {/* Mobile: hamburger button on left */}
                    <button
                        className={styles.hamburger}
                        onClick={() => setMobileMenuOpen(o => !o)}
                        aria-label="Toggle menu"
                    >
                        <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.hamburgerLineOpen1 : ''}`} />
                        <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.hamburgerLineOpen2 : ''}`} />
                        <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.hamburgerLineOpen3 : ''}`} />
                    </button>

                    {/* Centered Logo */}
                    <div className={styles.navCenter}>
                        <Link href="/" className={styles.logo}>
                            <Image src="/logo.svg" alt="Owambe House" className={styles.logoImage} width={180} height={48} priority />
                        </Link>
                    </div>

                    {/* Right Utilities */}
                    <div className={styles.navRight}>
                        <div className={styles.searchWrapper}>
                            <input
                                type="text"
                                placeholder="SEARCH"
                                className={styles.searchInput}
                            />
                        </div>
                        <button className={styles.navLink}>ACCOUNT</button>
                        <button className={styles.navLink}>WISHLIST</button>
                        <button className={styles.cartBtn}>0</button>
                    </div>
                </nav>
            </header>

            {/* MOBILE DRAWER MENU */}
            <div className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.mobileDrawerOpen : ''}`}>
                <div className={styles.mobileDrawerInner}>
                    <Link href="/collections" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>New In</Link>
                    <Link href="/collections" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Shop</Link>
                    <Link href="/about" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Archive</Link>
                    <div className={styles.mobileDivider} />
                    <button className={styles.mobileLink}>Account</button>
                    <button className={styles.mobileLink}>Wishlist</button>
                    <div className={styles.mobileDivider} />
                    <div className={styles.mobileFootLinks}>
                        <span>Language: EN</span>
                        <span>Shipping: NG</span>
                    </div>
                </div>
            </div>

            {/* OVERLAY */}
            {mobileMenuOpen && (
                <div className={styles.mobileOverlay} onClick={() => setMobileMenuOpen(false)} />
            )}
        </>
    );
}
