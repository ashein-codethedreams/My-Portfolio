'use client';

import styles from './Experience.module.css';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import Reveal from './Reveal';
import { experienceData } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';

function ExperienceCard({ item }) {
    return (
        <Reveal threshold={0.15} className={styles.timelineItem}>
            <div className={styles.timelinePoint}></div>
            <div className={styles.timelineCard}>
                <div className={styles.timelineCardHeader}>
                    <h3 className={styles.timelineRole}>{item.role}</h3>
                    <span className={styles.timelinePeriod}>
                        <Icon name="clock" size={14} /> {item.period}
                    </span>
                </div>
                <h4 className={styles.timelineCompany}>{item.company}</h4>
                <p className={styles.timelineLocation}>
                    <Icon name="map-pin" size={14} /> {item.location}
                </p>
                <p className={styles.timelineDescription}>{item.description}</p>
                <ul className={styles.timelineHighlights}>
                    {item.highlights.map((highlight) => (
                        <li key={highlight}>
                            <Icon name="check-circle" size={15} /> {highlight}
                        </li>
                    ))}
                </ul>
            </div>
        </Reveal>
    );
}

export default function Experience() {
    const { lang } = useLanguage();

    const list = experienceData[lang] ?? experienceData.en;
    const stats = experienceData.stats[lang] ?? experienceData.stats.en;
    const header = experienceData.sectionHeader[lang] ?? experienceData.sectionHeader.en;

    return (
        <section className="section section-even" id="experience">
            <div className="container">
                <SectionHeader subtitle={header.subtitle} title={header.title} />

                {/* Stats Summary row */}
                <div className={styles.experienceStatsRow}>
                    {stats.map((stat) => (
                        <div key={stat.label} className={styles.statCard}>
                            <span className={styles.statNumber}>{stat.number}</span>
                            <span className={styles.statLabel}>{stat.label}</span>
                        </div>
                    ))}
                </div>

                {/* Timeline list */}
                <div className={styles.timelineContainer}>
                    <div className={styles.timelineLine}></div>
                    {list.map((item) => (
                        <ExperienceCard key={`${item.company}-${item.period}`} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}
