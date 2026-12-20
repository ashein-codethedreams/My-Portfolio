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
    const { scrolled } = useScrollPosition();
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
                <div
                    className={styles.navBackdrop}
                    onClick={closeMenu}
                    aria-hidden="true"
                />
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
                    {langMounted && (
                        <div
                            className={styles.langToggle}
                            role="group"
                            aria-label="Switch language"
                        >
                            <button
                                className={`${styles.langSegment} ${!isJa ? styles.active : ''}`}
                                onClick={() => isJa && toggleLang()}
                                aria-pressed={!isJa}
                                id="lang-en-btn"
                            >
                                EN
                            </button>
                            <button
                                className={`${styles.langSegment} ${isJa ? styles.active : ''}`}
                                onClick={() => !isJa && toggleLang()}
                                aria-pressed={isJa}
                                id="lang-ja-btn"
                            >
                                JP
                            </button>
                        </div>
                    )}

                    {/* Dark / light mode toggle */}
                    {themeMounted && (
                        <button
                            className={styles.themeToggle}
                            onClick={toggleTheme}
                            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            id="theme-toggle-btn"
                        >
                            <span className={styles.themeToggleIcon}>
                                <Icon name={isDark ? 'sun' : 'moon'} size={18} />
                            </span>
                        </button>
                    )}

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
        </nav>
    );
}
