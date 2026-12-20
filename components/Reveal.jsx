'use client';

import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

export default function Reveal({
    as: Component = 'div',
    threshold = 0.1,
    className = '',
    children,
    ...rest
}) {
    const [ref, isVisible] = useIntersectionObserver({ threshold });

    return (
        <Component
            ref={ref}
            className={`${className} ${isVisible ? 'reveal revealed' : 'reveal'}`.trim()}
            {...rest}
        >
            {children}
        </Component>
    );
}
