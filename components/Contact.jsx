'use client';
import styles from './Contact.module.css';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import Reveal from './Reveal';
import { contactData } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';

export default function Contact() {
    const { lang } = useLanguage();

    const t = contactData[lang] ?? contactData.en;
    const header = contactData.sectionHeader[lang] ?? contactData.sectionHeader.en;

    return (
        <section className="section" id="contact">
            <div className="container">
                <SectionHeader subtitle={header.subtitle} title={header.title} />
                <div className={styles.contactContainer}>
                    <Reveal className={styles.contactInfo}>
                        <p className={styles.contactIntro}>{t.intro}</p>
                        <div className={styles.contactDetails}>
                            {t.details.map((item) => (
                                <div key={item.label} className={styles.contactItem}>
                                    <div className={styles.contactIcon}>
                                        <Icon name={item.icon} size={20} />
                                    </div>
                                    <div>
                                        <h4>{item.label}</h4>
                                        {item.href ? (
                                            <a href={item.href}>{item.value}</a>
                                        ) : (
                                            <p>{item.value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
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
