'use client';

import { useState, useEffect } from 'react';

export function useScrollPosition(threshold = 50) {
    const [scrolled, setScrolled] = useState(false);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = window.scrollY;
            const maxScroll =
                document.documentElement.scrollHeight - document.documentElement.clientHeight;
            setScrolled(currentScroll > threshold);
            setShowBackToTop(currentScroll > 500);
            setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, currentScroll / maxScroll)) : 0);
        };

        const frame = window.requestAnimationFrame(handleScroll);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener('scroll', handleScroll);
        };
    }, [threshold]);

    return { scrolled, showBackToTop, progress };
}
