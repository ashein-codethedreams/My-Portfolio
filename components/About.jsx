'use client';

import Image from 'next/image';
import styles from './About.module.css';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import Reveal from './Reveal';
import { aboutData, heroData } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';

export default function About() {
    const { lang } = useLanguage();

    const t = aboutData[lang] ?? aboutData.en;
    const header = aboutData.sectionHeader[lang] ?? aboutData.sectionHeader.en;

    return (
        <section className="section section-even" id="about">
            <div className="container">
                <SectionHeader subtitle={header.subtitle} title={header.title} />
                <div className={styles.aboutContainer}>
                    {/* Profile Photo Column */}
                    <div className={styles.aboutPhotoColumn}>
                        <div className={styles.profilePhotoOuter}>
                            <div className={styles.profileRing}></div>
                            <div className={styles.profilePhotoInner}>
                                <Image
                                    src="/assets/MyPhoto.jpg"
                                    alt={`${heroData.name[lang] ?? heroData.name.en} – Frontend Developer`}
                                    width={340}
                                    height={400}
                                    className={styles.profilePhoto}
                                />
                            </div>
                            {/* Floating availability badge */}
                            <div className={styles.profileBadge}>
                                <span className={styles.profileBadgeDot}></span>
                                <span className={styles.profileBadgeText}>
                                    {lang === 'ja' ? 'お仕事募集中' : 'Available for Work'}
                                </span>
                            </div>
                            {/* Floating experience tag */}
                            <div className={styles.profileExpTag}>
                                <Icon name="code" size={18} />
                                <div>
                                    <span className={styles.profileExpNum}>3.5+</span>
                                    <span className={styles.profileExpLabel}>
                                        {lang === 'ja' ? '年の経験' : 'Years Exp.'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Column */}
                    <Reveal className={styles.aboutContent}>
                        {t.paragraphs.map((paragraph, i) => (
                            <p key={i} className={styles.aboutText}>
                                {typeof paragraph === 'string' ? (
                                    paragraph
                                ) : (
                                    <>
                                        {paragraph.before}
                                        <strong>{paragraph.strong}</strong>
                                        {paragraph.after}
                                    </>
                                )}
                            </p>
                        ))}
                        <div className={styles.expertiseCards}>
                            {t.expertise.map((item) => (
                                <div key={item.title} className={styles.expertiseCard}>
                                    <div className={styles.expertiseIcon}>
                                        <Icon name={item.icon} size={20} />
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
