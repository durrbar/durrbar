import type { Theme } from '@mui/material/styles';

import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Collapse from '@mui/material/Collapse';
import { useTheme } from '@mui/material/styles';

import { usePathname } from 'src/routes/hooks';

import { maxLine, varAlpha } from 'src/theme/styles';

import { Scrollbar } from 'src/components/scrollbar';

import { NavItem } from './nav-item';
import { Subheader } from './styles';
import { useHeadingScroll } from './hooks';

import type { NavItemBase } from './types';

// ----------------------------------------------------------------------

export function Sidebar() {
    const theme = useTheme();
    const [open, setOpen] = useState(true);
    const [toc, setToc] = useState<NavItemBase[]>([]);

    const activeId = useHeadingScroll();

    const handleToggle = useCallback(() => {
        setOpen((prev) => !prev);
    }, []);

    const cssVars = createCssVars(theme);

    const pathname = usePathname();

    useEffect(() => {
        if (typeof window === 'undefined') return; // Ensure this only runs on the client side

        // Select all h1 and h2 elements from the DOM
        const headings = Array.from(document.querySelectorAll('h1, h2'));

        if (headings.length === 0) return; // Exit if no headings are found

        const menuItems: NavItemBase[] = [];

        headings.forEach((heading) => {
            const text = heading.textContent?.trim() || ''; // Extract the text content of the heading
            const id = heading.id || text.toLowerCase().replace(/\s+/g, '-'); // Use existing ID or generate one

            const subItem: NavItemBase = {
                title: text,
                path: `#${id}`,
            };

            menuItems.push(subItem); // Add each heading as a NavItemBase
        });

        setToc(menuItems); // Set the TOC state with the generated items
    }, [pathname]); // Only run this effect once on mount

    return (
        <Box
            sx={{
                top: 0,
                right: 0,
                height: 1,
                display: 'flex',
                position: 'fixed',
                zIndex: 19,
                flex: '1 1 auto',
                flexDirection: 'column',
                bgcolor: 'var(--layout-nav-bg)',
                width: 'var(--layout-nav-vertical-width)',
                pt: 'calc(var(--layout-nav-horizontal-height) / 2)',
                transition: theme.transitions.create(['width'], {
                    easing: 'var(--layout-transition-easing)',
                    duration: 'var(--layout-transition-duration)',
                }),
            }}
        >
            <Scrollbar fillContent>
                <Stack component="nav" sx={{ ...cssVars, flex: '1 1 auto', pl: 2 }}>
                    <Subheader data-title="On This Page" open={open} onClick={handleToggle}>
                        On This Page
                    </Subheader>

                    <Collapse in={open}>
                        <Box
                            component="ul"
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--nav-item-gap)',
                            }}
                        >
                            {toc.map((list) => (
                                <NavItem
                                    key={list.path}
                                    // slots
                                    path={list.path}
                                    title={list.title}
                                    // state
                                    active={list.path === `#${activeId}`}
                                    // styles
                                    sx={{ ...maxLine({ line: 1 }) }}
                                // actions
                                />
                            ))}
                        </Box>
                    </Collapse>
                </Stack>
            </Scrollbar>
        </Box>
    );
}

export function createCssVars(theme: Theme) {
    const {
        shape,
        spacing,
        vars: { palette },
    } = theme;

    return {
        // Spacing and sizing
        '--nav-item-gap': spacing(0.5),
        '--nav-item-radius': `${shape.borderRadius * 3}px 0 0 ${shape.borderRadius * 3}px`,
        '--nav-item-pt': spacing(0.9),
        '--nav-item-pr': spacing(1),
        '--nav-item-pb': spacing(0.5),
        '--nav-item-pl': spacing(2),

        // Root heights
        '--nav-item-root-height': '36px',
        // Sub heights
        '--nav-item-sub-height': '36px',

        // Bullet sizes and colors
        '--nav-bullet-size': '12px',
        '--nav-bullet-light-color': '#EDEFF2',
        '--nav-bullet-dark-color': '#282F37',

        // Colors
        '--nav-item-color': palette.text.secondary,
        '--nav-item-hover-bg': palette.action.hover,
        '--nav-item-caption-color': palette.text.disabled,

        // Root active colors
        '--nav-item-root-active-color': palette.primary.main,
        '--nav-item-root-active-color-on-dark': palette.primary.light,
        '--nav-item-root-active-bg': varAlpha(palette.primary.mainChannel, 0.08),
        '--nav-item-root-active-hover-bg': varAlpha(palette.primary.mainChannel, 0.16),

        // Root open colors
        '--nav-item-root-open-color': palette.text.primary,
        '--nav-item-root-open-bg': palette.action.hover,

        // Sub active colors
        '--nav-item-sub-active-color': palette.text.primary,
        '--nav-item-sub-active-bg': palette.action.hover,
        '--nav-item-sub-open-color': palette.text.primary,
        '--nav-item-sub-open-bg': palette.action.hover,

        // Subheader colors
        '--nav-subheader-color': palette.text.disabled,
        '--nav-subheader-hover-color': palette.text.primary,
    };
}
