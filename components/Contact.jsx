'use client';

import { useState } from 'react';
import styles from './Contact.module.css';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import Reveal from './Reveal';
import { contactData } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';

export default function Contact() {
    const { lang } = useLanguage();
    const [copied, setCopied] = useState(false);

    const t = contactData[lang] ?? contactData.en;
    const header = contactData.sectionHeader[lang] ?? contactData.sectionHeader.en;

    const handleCopyEmail = async (email) => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <section className="section" id="contact">
            <div className="container">
                <SectionHeader subtitle={header.subtitle} title={header.title} />
                <div className={styles.contactContainer}>
                    <Reveal className={styles.contactInfo}>
                        <p className={styles.contactIntro}>{t.intro}</p>
                        <div className={styles.contactDetails}>
                            {t.details.map((item) => {
                                const isEmail = item.href?.startsWith('mailto:');
                                return (
                                    <div key={item.label} className={styles.contactItem}>
                                        <div className={styles.contactIcon}>
                                            <Icon name={item.icon} size={20} />
                                        </div>
                                        <div className={styles.contactItemBody}>
                                            <h4>{item.label}</h4>
                                            <div className={styles.contactValueRow}>
                                                {item.href ? (
                                                    <a href={item.href}>{item.value}</a>
                                                ) : (
                                                    <p>{item.value}</p>
                                                )}
                                                {isEmail && (
                                                    <button
                                                        type="button"
                                                        className={`${styles.copyButton} ${copied ? styles.copied : ''}`}
                                                        onClick={() => handleCopyEmail(item.value)}
                                                        aria-live="polite"
                                                    >
                                                        <Icon
                                                            name={copied ? 'check' : 'copy'}
                                                            size={13}
                                                        />
                                                        <span>
                                                            {copied ? t.copiedEmail : t.copyEmail}
                                                        </span>
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className={styles.availableBadge}>
                            <span className={styles.pulseDot}></span>
                            {t.availableBadge}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
