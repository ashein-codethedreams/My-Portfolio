'use client';

import styles from './Skills.module.css';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import Badge from './Badge';
import { skillCategories } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';

const TIER_LEVEL = {
    core: 3,
    production: 2,
    familiar: 1,
};

const TIER_VARIANT = {
    core: 'accent',
    production: 'subtle',
    familiar: 'muted',
};

export default function Skills() {
    const { lang } = useLanguage();

    const categories = skillCategories[lang] ?? skillCategories.en;
    const header = skillCategories.sectionHeader[lang] ?? skillCategories.sectionHeader.en;
    const tiers = skillCategories.tiers[lang] ?? skillCategories.tiers.en;

    return (
        <section className="section section-even" id="skills">
            <div className="container">
                <SectionHeader subtitle={header.subtitle} title={header.title} />
                <div className={styles.skillsContainer}>
                    {categories.map((category, categoryIndex) => (
                        <article key={category.title} className={styles.skillsCategory}>
                            <div className={styles.categoryHeader}>
                                <div className={styles.categoryIcon} aria-hidden="true">
                                    <Icon name={category.icon} size={18} />
                                </div>
                                <div className={styles.categoryHeading}>
                                    <span className={styles.categoryIndex}>
                                        0{categoryIndex + 1}
                                    </span>
                                    <h3 className={styles.skillsCategoryTitle}>{category.title}</h3>
                                </div>
                                <span className={styles.skillCount}>
                                    {String(category.skills.length).padStart(2, '0')}
                                </span>
                            </div>
                            <div className={styles.skillItems}>
                                {category.skills.map((skill) => {
                                    const level = TIER_LEVEL[skill.tier] ?? 1;
                                    const tierLabel = tiers[skill.tier] ?? skill.tier;
                                    return (
                                        <div key={skill.name} className={styles.skillItem}>
                                            <div className={styles.skillInfo}>
                                                <div className={styles.skillLabel}>
                                                    <span className={styles.skillName}>
                                                        {skill.name}
                                                    </span>
                                                    {skill.years && (
                                                        <span className={styles.skillYears}>
                                                            {skill.years}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className={styles.skillMeta}>
                                                    <Badge variant={TIER_VARIANT[skill.tier]}>
                                                        {tierLabel}
                                                    </Badge>
                                                    <div
                                                        className={styles.tierSegments}
                                                        aria-hidden="true"
                                                    >
                                                        {[1, 2, 3].map((step) => (
                                                            <span
                                                                key={step}
                                                                className={`${styles.tierSegment} ${step <= level ? styles.tierSegmentFilled : ''}`}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
