import { useState, useEffect } from 'react';

import { usePathname } from 'src/routes/hooks';

export function useHeadingScroll() {
    const [activeId, setActiveId] = useState('');

    const pathname = usePathname();

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const heading = entry.target as HTMLElement;

                    if (entry.isIntersecting) {
                        const rect = heading.getBoundingClientRect();

                        // Only set activeId if the heading is within the specified top threshold
                        if (rect.top <= 80) {
                            setActiveId(heading.id);
                        }
                    }
                });
            },
            {
                threshold: [0, 0.1],
                rootMargin: '-80px 0px 0px 0px', // Adjust rootMargin to fine-tune
            }
        );

        const headings: Element[] = Array.from(document.querySelectorAll('h1, h2'));
        headings.forEach((heading) => observer.observe(heading));

        // Cleanup function to unobserve headings
        return () => {
            headings.forEach((heading) => observer.unobserve(heading));
        };
    }, [pathname]);

    return activeId;
}
