'use client';

import styles from './Footer.module.css';
import { footerData, heroData } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';
import SocialLinks from './SocialLinks';

export default function Footer() {
    const { lang } = useLanguage();

    const t = footerData[lang] ?? footerData.en;

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerContent}>
                    <div className={styles.footerBrand}>
                        <a href="#home" className={`${styles.footerLogo} logo-gradient`}>
                            {footerData.brand}
                        </a>
                        <p>{t.tagline}</p>
                    </div>
                    <div className={styles.footerLinks}>
                        <h4>{t.quickLinksLabel}</h4>
                        <ul>
                            {t.quickLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className={styles.footerSocial}>
                        <h4>{t.connect}</h4>
                        <SocialLinks
                            items={footerData.socials}
                            className={styles.footerSocialLinks}
                            iconSize={16}
                        />
                    </div>
                </div>
                <div className={styles.footerBottom}>
                    <p>
                        {t.copyright(
                            new Date().getFullYear(),
                            heroData.name[lang] ?? heroData.name.en,
                        )}
                    </p>
                </div>
            </div>
        </footer>
    );
}
