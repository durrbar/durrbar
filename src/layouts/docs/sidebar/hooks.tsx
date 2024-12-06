import { useRef, useState, useEffect } from 'react';

import type { NavItemBase } from './types';


const TOP_OFFSET = 85;

export function getHeaderAnchors(): HTMLAnchorElement[] {
    return Array.prototype.filter.call(
        document.getElementsByClassName('mdx-header-anchor'),
        (testElement) => (
            testElement.parentNode.nodeName === 'H1' ||
            testElement.parentNode.nodeName === 'H2' ||
            testElement.parentNode.nodeName === 'H3'
        )
    );
}

/**
 * Sets up Table of Contents highlighting.
 */
export function useTocHighlight() {
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const timeoutRef = useRef<number | null>(null);

    useEffect(() => {
        function updateActiveLink() {
            const pageHeight = document.body.scrollHeight;
            const scrollPosition = window.scrollY + window.innerHeight;
            const headersAnchors = getHeaderAnchors();

            if (scrollPosition >= 0 && pageHeight - scrollPosition <= 0) {
                // Scrolled to bottom of page.
                setCurrentIndex(headersAnchors.length - 1);
                return;
            }

            let index = -1;
            while (index < headersAnchors.length - 1) {
                const headerAnchor = headersAnchors[index + 1];
                const { top } = headerAnchor.getBoundingClientRect();

                if (top >= TOP_OFFSET) {
                    break;
                }
                index += 1;
            }

            setCurrentIndex(Math.max(index, 0));
        }

        function throttledUpdateActiveLink() {
            if (timeoutRef.current === null) {
                timeoutRef.current = window.setTimeout(() => {
                    timeoutRef.current = null;
                    updateActiveLink();
                }, 100);
            }
        }

        document.addEventListener('scroll', throttledUpdateActiveLink);
        document.addEventListener('resize', throttledUpdateActiveLink);

        updateActiveLink();

        return () => {
            if (timeoutRef.current != null) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
            document.removeEventListener('scroll', throttledUpdateActiveLink);
            document.removeEventListener('resize', throttledUpdateActiveLink);
        };
    }, []);

    return {
        currentIndex,
    };
}

export function useToc(pathname: string) {
    const [toc, setToc] = useState<NavItemBase[]>([]);

    // Function to generate the TOC
    const generateToc = () => {
        if (typeof window === 'undefined') return []; // Ensure this only runs on the client side

        const anchors = getHeaderAnchors(); // Use the custom function to get anchor elements within h1, h2, and h3

        if (anchors.length === 0) return []; // Exit early if no anchor elements are found

        const menuItems: NavItemBase[] = [];

        anchors.forEach((anchor) => {
            const text = anchor.parentNode?.textContent?.trim() || ''; // Extract the text content of the header
            const id = anchor.getAttribute('href')?.substring(1) || text.toLowerCase().replace(/\s+/g, '-'); // Get the ID from the href or generate one

            const subItem: NavItemBase = {
                title: text,
                path: `#${id}`,
            };

            menuItems.push(subItem); // Add each heading as a NavItemBase
        });

        if (menuItems.length > 0) {
            // Add "Overview" at the top of the TOC
            menuItems[0] = {
                path: '#',
                title: 'Overview',
            };
        }

        return menuItems; // Return the generated menu items
    };

    // Use useEffect to generate and set the TOC on the first render
    useEffect(() => {
        const initialToc = generateToc(); // Generate the TOC based on current headers
        setToc(initialToc); // Set the initial TOC
    }, [pathname]); // This effect runs only once on the first render

    return toc; // Return the TOC
}