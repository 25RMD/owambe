import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>

            {/* UPPER ROW */}
            <div className={styles.upperGrid}>

                {/* Column 1: Contact */}
                <div className={styles.col}>
                    <span className={styles.colHeading}>CONTACT US</span>
                    <a href="#" className={styles.footLink}>WHATSAPP</a>
                    <a href="mailto:hello@owambehouse.com" className={styles.footLink}>EMAIL</a>

                    <div className={styles.spacerLg}></div>

                    <a href="#" className={styles.footLink}>SHIPPING: IT</a>
                    <a href="#" className={styles.footLink}>LANGUAGE: EN</a>
                </div>

                {/* Column 2: Shop Online */}
                <div className={styles.col}>
                    <span className={styles.colHeading}>SHOP ONLINE</span>
                    <Link href="/shipping" className={styles.footLink}>SHIPPING</Link>
                    <Link href="/payments" className={styles.footLink}>PAYMENTS</Link>
                    <Link href="/returns" className={styles.footLink}>RETURNS AND REFUNDS</Link>

                    <div className={styles.spacerLg}></div>

                    <Link href="/about" className={styles.footLink}>ABOUT US</Link>
                    <a href="#" className={styles.footLink}>TRAVEL CAPSULE</a>
                    <Link href="/about" className={styles.footLink}>CONTACTS</Link>
                </div>

                {/* Column 3: Newsletter & Support */}
                <div className={`${styles.col} ${styles.newsletterCol}`}>
                    <span className={styles.colHeading}>JOIN THE NEWSLETTER</span>
                    <p className={styles.newsletterSubtext}>Sign up and get 10% off your next order</p>
                    <span className={styles.emailLabel}>Email</span>
                    <input type="email" className={styles.emailInput} />
                    <p className={styles.privacyNote}>By signing up to our newsletter, you agree with our privacy policy.</p>
                    <button className={styles.subscribeBtn}>SUBSCRIBE</button>

                    <div className={styles.spacerLg}></div>

                    <a href="mailto:support@8pm.it" className={styles.footLink}>SUPPORT@8PM.IT</a>
                    <a href="tel:+39051982689" className={styles.footLink}>TEL: +39 051 982689</a>

                    <div className={styles.spacerSm}></div>

                    <Link href="/privacy" className={styles.footLink}>PRIVACY POLICY</Link>
                    <Link href="/terms" className={styles.footLink}>TERMS AND CONDITIONS</Link>
                    <a href="#" className={styles.footLink}>MANAGE PREFERENCES</a>
                </div>

                {/* Column 4: Instagram */}
                <div className={`${styles.col}`}>
                    <a href="#" className={styles.footLink}>INSTAGRAM</a>
                </div>
            </div>

            {/* SPACER */}
            <div className={styles.spacerXl}></div>

            {/* BOTTOM LEGAL ROW */}
            <div className={styles.bottomRow}>
                <span>POWERED BY MADE IN EVOLVE</span>

                <span className={styles.copyright}>
                    Copyright &copy; {new Date().getFullYear()} GRUPPO M.G. S.r.l.
                </span>

                <div className={styles.bottomRight}>
                    <span>VAT IT03162501203</span>
                    <div className={styles.paymentIcons}>
                        <div className={styles.payIcon}>AMEX</div>
                        <div className={styles.payIcon}>Apple Pay</div>
                        <div className={styles.payIcon}>G Pay</div>
                        <div className={`${styles.payIcon} ${styles.payIconMastercard}`}>
                            <div className={styles.mastercardRed}></div>
                            <div className={styles.mastercardYellow}></div>
                        </div>
                        <div className={`${styles.payIcon} ${styles.payIconVisa}`}>VISA</div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
