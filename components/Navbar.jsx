'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import styles from './Navbar.module.css';
import { navLinks } from '@/data/portfolio';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useActiveSection } from '@/hooks/useIntersectionObserver';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';
import Icon from './Icon';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const hamburgerRef = useRef(null);
    const { scrolled, progress } = useScrollPosition();
    const { theme, toggleTheme, mounted: themeMounted } = useTheme();
    const { lang, toggleLang, mounted: langMounted } = useLanguage();

    const links = navLinks[lang] ?? navLinks.en;
    const sectionIds = useMemo(() => links.map((l) => l.href.replace('#', '')), [links]);
    const activeId = useActiveSection(sectionIds);

    const toggleMenu = () => setMenuOpen((prev) => !prev);
    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    useEffect(() => {
        if (!menuOpen) return undefined;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setMenuOpen(false);
                hamburgerRef.current?.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [menuOpen]);

    const isDark = theme === 'dark';
    const isJa = lang === 'ja';

    return (
        <nav
            className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
            id="navbar"
            aria-label={isJa ? 'メインナビゲーション' : 'Primary navigation'}
        >
            {menuOpen && (
                <div className={styles.navBackdrop} onClick={closeMenu} aria-hidden="true" />
            )}
            <div className={`container ${styles.navContainer}`}>
                <a href="#home" className={styles.navLogo} onClick={closeMenu}>
                    <span className="logo-gradient">Portfolio</span>
                </a>

                <ul
                    id="primary-navigation"
                    className={`${styles.navMenu} ${menuOpen ? styles.active : ''}`}
                >
                    {links.map((link) => {
                        const isActive = activeId === link.href.replace('#', '');
                        return (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                                    aria-current={isActive ? 'location' : undefined}
                                    onClick={closeMenu}
                                >
                                    {link.label}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <div className={styles.navActions}>
                    {/* Language toggle pill */}
                    <div
                        className={`${styles.langToggle} ${!langMounted ? styles.togglePlaceholder : ''}`}
                        role={langMounted ? 'group' : undefined}
                        aria-label={langMounted ? 'Switch language' : undefined}
                        aria-hidden={!langMounted ? true : undefined}
                    >
                        <button
                            type="button"
                            className={`${styles.langSegment} ${langMounted && !isJa ? styles.active : ''}`}
                            onClick={() => isJa && toggleLang()}
                            aria-pressed={langMounted ? !isJa : undefined}
                            tabIndex={langMounted ? undefined : -1}
                            id="lang-en-btn"
                        >
                            EN
                        </button>
                        <button
                            type="button"
                            className={`${styles.langSegment} ${langMounted && isJa ? styles.active : ''}`}
                            onClick={() => !isJa && toggleLang()}
                            aria-pressed={langMounted ? isJa : undefined}
                            tabIndex={langMounted ? undefined : -1}
                            id="lang-ja-btn"
                        >
                            JP
                        </button>
                    </div>

                    {/* Dark / light mode toggle */}
                    <button
                        type="button"
                        className={`${styles.themeToggle} ${!themeMounted ? styles.togglePlaceholder : ''}`}
                        onClick={toggleTheme}
                        aria-label={
                            themeMounted
                                ? isDark
                                    ? 'Switch to light mode'
                                    : 'Switch to dark mode'
                                : undefined
                        }
                        aria-hidden={!themeMounted ? true : undefined}
                        tabIndex={themeMounted ? undefined : -1}
                        id="theme-toggle-btn"
                    >
                        <span className={styles.themeToggleIcon}>
                            <Icon name={themeMounted && isDark ? 'sun' : 'moon'} size={18} />
                        </span>
                    </button>

                    {/* Hamburger */}
                    <button
                        ref={hamburgerRef}
                        type="button"
                        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerActive : ''}`}
                        onClick={toggleMenu}
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                        aria-controls="primary-navigation"
                    >
                        <span className={styles.bar}></span>
                        <span className={styles.bar}></span>
                        <span className={styles.bar}></span>
                    </button>
                </div>
            </div>
            <div
                className={styles.scrollProgress}
                style={{ transform: `scaleX(${progress})` }}
                aria-hidden="true"
            />
        </nav>
    );
}
