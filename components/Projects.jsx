'use client';

import styles from './Projects.module.css';
import SectionHeader from './SectionHeader';
import { projects } from '@/data/portfolio';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useLanguage } from '@/hooks/useLanguage';

function ProjectCard({ project, index, labels }) {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
    const hasLiveLink = project.live && project.live !== '#';
    const hasGithubLink = project.github && project.github !== '#';

    return (
        <article
            ref={ref}
            className={`${styles.projectCard} ${index === 0 ? styles.featuredProject : ''} ${isVisible ? 'reveal revealed' : 'reveal'}`}
        >
            <div className={styles.projectHeader}>
                <div className={styles.projectMeta}>
                    <span className={styles.projectNumber}>
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.projectIcon} aria-hidden="true">
                        <i className={project.icon}></i>
                    </span>
                    <span className={styles.projectType}>{labels.project}</span>
                </div>
                <div className={styles.projectActions}>
                    {hasGithubLink && (
                        <a
                            href={project.github}
                            className={styles.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={labels.sourceCode}
                            title={labels.sourceCode}
                        >
                            <i className="fab fa-github"></i>
                        </a>
                    )}
                    {hasLiveLink && (
                        <a
                            href={project.live}
                            className={styles.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={labels.liveDemo}
                            title={labels.liveDemo}
                        >
                            <i className="fas fa-external-link-alt"></i>
                        </a>
                    )}
                </div>
            </div>
            <div className={styles.projectBody}>
                <div className={styles.projectInfo}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <p className={styles.projectDescription}>{project.description}</p>
                    <div className={styles.projectTags}>
                        {project.tags.map((tag) => (
                            <span key={tag} className={styles.tag}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
                <div className={styles.projectHighlights}>
                    <p className={styles.highlightsLabel}>{labels.highlights}</p>
                    <ul className={styles.highlightsList}>
                        {project.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </article>
    );
}

export default function Projects() {
    const { lang } = useLanguage();

    const list = projects[lang] ?? projects.en;
    const header = projects.sectionHeader[lang] ?? projects.sectionHeader.en;
    const labels = projects.labels[lang] ?? projects.labels.en;

    return (
        <section className="section" id="projects">
            <div className="container">
                <SectionHeader subtitle={header.subtitle} title={header.title} />
                <div className={styles.projectsGrid}>
                    {list.map((project, index) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                            index={index}
                            labels={labels}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
