'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './Hero.module.css';
import { heroData } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import CodeMockup from './CodeMockup';
import Icon from './Icon';
import SocialLinks from './SocialLinks';

const ROLE_TEXT = {
    en: ['Frontend Software Developer', 'React & Next.js Specialist', 'Bilingual IT Programmer'],
    ja: ['フロントエンドエンジニア', 'React・Next.jsスペシャリスト', 'バイリンガルITプログラマー'],
};

export default function Hero() {
    const [typedText, setTypedText] = useState('');
    const { lang } = useLanguage();
    const prefersReducedMotion = usePrefersReducedMotion();
    const heroRef = useRef(null);

    const t = heroData[lang] ?? heroData.en;
    const roles = ROLE_TEXT[lang] ?? ROLE_TEXT.en;
    const displayedRole = prefersReducedMotion ? roles[0] : typedText;

    // Spotlight cursor tracking
    useEffect(() => {
        if (prefersReducedMotion) return undefined;

        const handleMouseMove = (e) => {
            if (!heroRef.current) return;
            const rect = heroRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            heroRef.current.style.setProperty('--mouse-x', `${x}px`);
            heroRef.current.style.setProperty('--mouse-y', `${y}px`);
        };

        const heroElement = heroRef.current;
        if (heroElement) {
            heroElement.addEventListener('mousemove', handleMouseMove);
        }
        return () => {
            if (heroElement) {
                heroElement.removeEventListener('mousemove', handleMouseMove);
            }
        };
    }, [prefersReducedMotion]);

    // Typewriter effect
    useEffect(() => {
        if (prefersReducedMotion) return undefined;

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentText = '';
        let timer = null;

        const type = () => {
            const currentRole = roles[roleIndex];

            if (!isDeleting) {
                // Add character
                currentText = currentRole.substring(0, charIndex + 1);
                setTypedText(currentText);
                charIndex++;

                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    timer = setTimeout(type, 2500); // Hold role text for 2.5 seconds
                } else {
                    timer = setTimeout(type, 80); // Typing speed
                }
            } else {
                // Delete character
                currentText = currentRole.substring(0, charIndex - 1);
                setTypedText(currentText);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length; // Cycle next role
                    timer = setTimeout(type, 500); // Pause before typing next
                } else {
                    timer = setTimeout(type, 40); // Deleting speed
                }
            }
        };

        timer = setTimeout(type, 500);
        return () => clearTimeout(timer);
    }, [prefersReducedMotion, roles]);

    return (
        <section className={styles.hero} id="home" ref={heroRef}>
            <div className={styles.spotlight}></div>
            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.heroContent}>
                    <p className={styles.heroEyebrow}>
                        <span>01</span>{' '}
                        {lang === 'ja' ? 'フロントエンド開発' : 'FRONTEND DEVELOPMENT'}
                    </p>
                    <p className={styles.heroGreeting}>
                        <span className={styles.wave}>👋</span> {t.greeting}
                    </p>
                    {lang === 'ja' && heroData.furigana && (
                        <p className={styles.heroFurigana}>{heroData.furigana}</p>
                    )}
                    <h1 className={styles.heroName}>{heroData.name[lang] ?? heroData.name.en}</h1>
                    <p className={styles.heroTitle}>
                        <span className="sr-only">{roles[0]}</span>
                        <span className={styles.typingText} aria-hidden="true">
                            {displayedRole}
                        </span>
                        <span className={styles.mobileTitle} aria-hidden="true">
                            {lang === 'ja'
                                ? 'フロントエンドエンジニア'
                                : 'Frontend Software Developer'}
                        </span>
                    </p>
                    <p className={styles.heroDescription}>{t.description}</p>
                    <div className={styles.heroCta}>
                        <a href="#contact" className="btn btn-primary">
                            <Icon name="send" size={16} /> {t.cta.contact}
                        </a>
                        <a
                            href={t.cta.cvFile}
                            className="btn btn-outline"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Icon name="file-text" size={16} /> {t.cta.cv}
                        </a>
                    </div>
                    <SocialLinks
                        items={heroData.socials}
                        className={styles.heroSocials}
                        linkClassName={styles.socialLink}
                    />
                    <div className={styles.heroMeta}>
                        <span>{lang === 'ja' ? '希望・資格' : 'STATUS'}</span>
                        <strong>
                            {lang === 'ja'
                                ? '日本国内勤務希望 · JLPT N3 · 基本情報技術者 (FE)'
                                : 'OPEN TO OPPORTUNITIES · JLPT N3 · FE CERTIFIED'}
                        </strong>
                    </div>
                </div>
                <div className={styles.heroImage}>
                    <CodeMockup />
                </div>
            </div>
            <div className={styles.heroScrollIndicator}>
                <a href="#about" aria-label="Scroll down">
                    <Icon name="chevron-down" size={18} />
                </a>
            </div>
        </section>
    );
}
