'use client';

import styles from './Certificates.module.css';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import Reveal from './Reveal';
import Badge from './Badge';
import { certificates } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

function CertificateCard({ cert, disableTilt }) {
    const handleMouseMove = (e) => {
        if (disableTilt || !window.matchMedia('(pointer: fine)').matches) return;
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        const angleX = -(y - yc) / 15; // Sensitivity
        const angleY = (x - xc) / 15;
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.02, 1.02, 1.02)`;
        card.style.transition = 'transform 0.05s ease';
    };

    const handleMouseLeave = (e) => {
        if (disableTilt) return;
        const card = e.currentTarget;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.4s ease-out';
    };

    return (
        <Reveal
            className={`${styles.certificateCard} ${cert.featured ? styles.featuredCard : ''}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className={styles.certificateIcon}>
                <Icon name={cert.icon} size={cert.featured ? 28 : 22} />
            </div>
            <div className={styles.certificateContent}>
                {cert.badge && (
                    <div className={styles.certificateBadgeRow}>
                        <Badge variant="accent" icon="award">
                            {cert.badge}
                        </Badge>
                    </div>
                )}
                <h3>{cert.title}</h3>
                <p className={styles.certificateIssuer}>{cert.issuer}</p>
                <p className={styles.certificateDate}>
                    <Icon name="calendar" size={13} /> {cert.year}
                </p>
                <p className={styles.certificateDescription}>{cert.description}</p>
            </div>
        </Reveal>
    );
}

export default function Certificates() {
    const { lang } = useLanguage();
    const prefersReducedMotion = usePrefersReducedMotion();

    const list = certificates[lang] ?? certificates.en;
    const header = certificates.sectionHeader[lang] ?? certificates.sectionHeader.en;

    return (
        <section className="section" id="certificates">
            <div className="container">
                <SectionHeader subtitle={header.subtitle} title={header.title} />
                <div className={styles.certificatesGrid}>
                    {list.map((cert) => (
                        <CertificateCard
                            key={cert.title}
                            cert={cert}
                            disableTilt={prefersReducedMotion}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
