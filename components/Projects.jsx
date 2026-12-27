'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import styles from './Projects.module.css';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import Reveal from './Reveal';
import Badge from './Badge';
import { projects } from '@/data/portfolio';
import { useLanguage } from '@/hooks/useLanguage';

const ALL_CATEGORY = '__all__';

function ProjectCard({ project, index, isFeatured, labels, lang, onPreview }) {
    const hasLiveLink = project.live && project.live !== '#';
    const hasGithubLink = project.github && project.github !== '#';
    const isInProgress = project.status === 'in-progress';
    const teamText =
        lang === 'ja' ? `${project.teamSize}` : `${project.teamSize} ${labels.members}`;

    return (
        <Reveal
            as="article"
            className={`${styles.projectCard} ${isFeatured ? styles.featuredProject : ''}`}
        >
            <div className={styles.projectHeader}>
                <div className={styles.projectMeta}>
                    <span className={styles.projectNumber}>
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.projectIcon} aria-hidden="true">
                        <Icon name={project.icon} size={16} />
                    </span>
                    <span className={styles.projectType}>{project.category ?? labels.project}</span>
                </div>
                <div className={styles.projectActions}>
                    {isInProgress && <Badge variant="accent">{labels.inProgress}</Badge>}
                    {hasGithubLink && (
                        <a
                            href={project.github}
                            className={styles.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={labels.sourceCode}
                            title={labels.sourceCode}
                        >
                            <Icon name="github" size={16} />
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
                            <Icon name="external-link" size={15} />
                        </a>
                    )}
                    {!hasGithubLink && !hasLiveLink && !isInProgress && (
                        <Badge icon="lock" variant="subtle">
                            {labels.privateBadge}
                        </Badge>
                    )}
                </div>
            </div>
            {project.image && (
                <button
                    type="button"
                    className={styles.previewFrame}
                    onClick={() => onPreview(project)}
                    aria-label={
                        lang === 'ja'
                            ? `${project.title} のスクリーンショットを拡大`
                            : `View screenshot of ${project.title}`
                    }
                >
                    <Image
                        src={project.image}
                        alt={project.title}
                        width={1000}
                        height={460}
                        className={styles.previewImage}
                    />
                </button>
            )}
            <div className={styles.projectBody}>
                <div className={styles.projectInfo}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    {(project.period || project.teamSize) && (
                        <div className={styles.projectDetailsRow}>
                            {project.period && (
                                <span className={styles.detailChip}>
                                    <Icon name="clock" size={12} />
                                    {project.period}
                                </span>
                            )}
                            {project.teamSize && (
                                <span className={styles.detailChip}>
                                    <Icon name="users" size={12} />
                                    {teamText}
                                </span>
                            )}
                        </div>
                    )}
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
        </Reveal>
    );
}

function CareerSheetTable({ list, labels, lang }) {
    const th = labels.tableHeaders;

    return (
        <div className={styles.tableWrapper}>
            <table className={styles.careerTable}>
                <thead>
                    <tr>
                        <th scope="col">{th.period}</th>
                        <th scope="col">{th.project}</th>
                        <th scope="col">{th.team}</th>
                        <th scope="col">{th.phases}</th>
                        <th scope="col">{th.stack}</th>
                    </tr>
                </thead>
                <tbody>
                    {list.map((project, index) => (
                        <tr key={project.title}>
                            <td className={styles.cellPeriod}>
                                <span className={styles.periodText}>{project.period}</span>
                                {project.duration && (
                                    <span className={styles.durationText}>{project.duration}</span>
                                )}
                            </td>
                            <td className={styles.cellProject}>
                                <div className={styles.tableProjectTitleRow}>
                                    <span className={styles.tableProjectNumber}>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <strong>{project.title}</strong>
                                    {project.live && project.live !== '#' && (
                                        <a
                                            href={project.live}
                                            className={styles.tableLiveLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={labels.liveDemo}
                                            title={labels.liveDemo}
                                        >
                                            <Icon name="external-link" size={13} />
                                        </a>
                                    )}
                                    {project.status === 'in-progress' && (
                                        <Badge variant="accent">{labels.inProgress}</Badge>
                                    )}
                                </div>
                                <p className={styles.tableProjectDesc}>{project.description}</p>
                            </td>
                            <td className={styles.cellTeam}>
                                {lang === 'ja'
                                    ? project.teamSize
                                    : `${project.teamSize} ${labels.members}`}
                            </td>
                            <td className={styles.cellPhases}>
                                <div className={styles.tableChipList}>
                                    {project.phases?.map((phase) => (
                                        <span key={phase} className={styles.phaseChip}>
                                            {phase}
                                        </span>
                                    ))}
                                </div>
                            </td>
                            <td className={styles.cellStack}>
                                <div className={styles.tableChipList}>
                                    {project.tags.map((tag) => (
                                        <span key={tag} className={styles.tag}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function Projects() {
    const { lang } = useLanguage();
    const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORY);
    const [viewMode, setViewMode] = useState('cards');
    const [previewProject, setPreviewProject] = useState(null);

    useEffect(() => {
        if (!previewProject) return undefined;
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setPreviewProject(null);
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [previewProject]);

    const list = useMemo(() => projects[lang] ?? projects.en, [lang]);
    const header = projects.sectionHeader[lang] ?? projects.sectionHeader.en;
    const labels = projects.labels[lang] ?? projects.labels.en;

    const categories = useMemo(() => {
        const counts = new Map();
        for (const project of list) {
            if (!project.category) continue;
            counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
        }
        return Array.from(counts.entries());
    }, [list]);

    const activeCategory =
        selectedCategory === ALL_CATEGORY || categories.some(([cat]) => cat === selectedCategory)
            ? selectedCategory
            : ALL_CATEGORY;

    const filteredProjects = useMemo(
        () =>
            activeCategory === ALL_CATEGORY
                ? list
                : list.filter((project) => project.category === activeCategory),
        [list, activeCategory],
    );

    return (
        <section className="section" id="projects">
            <div className="container">
                <SectionHeader subtitle={header.subtitle} title={header.title} />

                <div className={styles.controlsBar}>
                    <div
                        className={styles.filterGroup}
                        role="group"
                        aria-label={lang === 'ja' ? 'カテゴリで絞り込み' : 'Filter by category'}
                    >
                        <button
                            type="button"
                            className={`${styles.filterChip} ${activeCategory === ALL_CATEGORY ? styles.filterChipActive : ''}`}
                            onClick={() => setSelectedCategory(ALL_CATEGORY)}
                            aria-pressed={activeCategory === ALL_CATEGORY}
                        >
                            <span>{labels.allFilter}</span>
                            <span className={styles.filterCount}>{list.length}</span>
                        </button>
                        {categories.map(([category, count]) => (
                            <button
                                type="button"
                                key={category}
                                className={`${styles.filterChip} ${activeCategory === category ? styles.filterChipActive : ''}`}
                                onClick={() => setSelectedCategory(category)}
                                aria-pressed={activeCategory === category}
                            >
                                <span>{category}</span>
                                <span className={styles.filterCount}>{count}</span>
                            </button>
                        ))}
                    </div>

                    <div
                        className={styles.viewToggle}
                        role="group"
                        aria-label={lang === 'ja' ? '表示形式' : 'View mode'}
                    >
                        <button
                            type="button"
                            className={`${styles.viewButton} ${viewMode === 'cards' ? styles.viewButtonActive : ''}`}
                            onClick={() => setViewMode('cards')}
                            aria-pressed={viewMode === 'cards'}
                        >
                            <Icon name="layers" size={14} />
                            <span>{labels.cardView}</span>
                        </button>
                        <button
                            type="button"
                            className={`${styles.viewButton} ${viewMode === 'table' ? styles.viewButtonActive : ''}`}
                            onClick={() => setViewMode('table')}
                            aria-pressed={viewMode === 'table'}
                        >
                            <Icon name="file-text" size={14} />
                            <span>{labels.tableView}</span>
                        </button>
                    </div>
                </div>

                {viewMode === 'cards' ? (
                    <div className={styles.projectsGrid}>
                        {filteredProjects.map((project, index) => (
                            <ProjectCard
                                key={project.title}
                                project={project}
                                index={index}
                                isFeatured={activeCategory === ALL_CATEGORY && index === 0}
                                labels={labels}
                                lang={lang}
                                onPreview={setPreviewProject}
                            />
                        ))}
                    </div>
                ) : (
                    <CareerSheetTable list={filteredProjects} labels={labels} lang={lang} />
                )}
            </div>

            {previewProject && (
                <div
                    className={styles.lightboxBackdrop}
                    role="dialog"
                    aria-modal="true"
                    aria-label={previewProject.title}
                    onClick={() => setPreviewProject(null)}
                >
                    <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.lightboxHeader}>
                            <span>{previewProject.title}</span>
                            <button
                                type="button"
                                className={styles.lightboxClose}
                                onClick={() => setPreviewProject(null)}
                                aria-label={lang === 'ja' ? '閉じる' : 'Close preview'}
                            >
                                ×
                            </button>
                        </div>
                        <Image
                            src={previewProject.image}
                            alt={previewProject.title}
                            width={1600}
                            height={900}
                            className={styles.lightboxImage}
                        />
                    </div>
                </div>
            )}
        </section>
    );
}
