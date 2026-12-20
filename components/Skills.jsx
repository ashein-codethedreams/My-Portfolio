'use client';

import styles from './Skills.module.css';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import { skillCategories } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';

export default function Skills() {
    const { lang } = useLanguage();

    const categories = skillCategories[lang] ?? skillCategories.en;
    const header = skillCategories.sectionHeader[lang] ?? skillCategories.sectionHeader.en;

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
                                {category.skills.map((skill) => (
                                    <div key={skill.name} className={styles.skillItem}>
                                        <div className={styles.skillInfo}>
                                            <span className={styles.skillName}>{skill.name}</span>
                                            <span className={styles.skillPercent}>
                                                {skill.percent}%
                                            </span>
                                        </div>
                                        <div
                                            className={styles.skillBar}
                                            role="progressbar"
                                            aria-label={`${skill.name} proficiency`}
                                            aria-valuemin="0"
                                            aria-valuemax="100"
                                            aria-valuenow={skill.percent}
                                        >
                                            <div
                                                className={styles.skillFill}
                                                style={{ width: `${skill.percent}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
