'use client';

import Link from '@mui/material/Link';

import { isExternalLink } from 'src/routes/utils';
import { RouterLink } from 'src/routes/components';

import { CONFIG } from 'src/config-global';
import { DocsContent } from 'src/layouts/docs/main';
import { varAlpha, stylesMode, bgGradient } from 'src/theme/styles';

import { Image } from 'src/components/image';
import { Markdown } from 'src/components/markdown';
import { markdownClasses } from 'src/components/markdown/classes';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import Intro from '../components/mdx/intro';
import Diagram from '../components/mdx/diagram-one';
import { Heading } from '../components/mdx/heading';
import DiagramGroup from '../components/mdx/diagram-group';
import YouWillLearn from '../components/mdx/you-will-learn';

// ----------------------------------------------------------------------

type ComponentTag = {
    [key: string]: any;
};

interface DiagramProps {
    name: string;
    alt: string;
    height: string;
    width: string;
    children: string;
    captionPosition: 'top' | 'bottom' | null;
}

const components = {
    img: ({ node, ...other }: ComponentTag) => (
        <Image
            ratio="16/9"
            className={markdownClasses.content.image}
            sx={{ borderRadius: 2 }}
            {...other}
        />
    ),
    a: ({ href, children, node, ...other }: ComponentTag) => {
        const linkProps = isExternalLink(href)
            ? { target: '_blank', rel: 'noopener' }
            : { component: RouterLink };

        return (
            <Link {...linkProps} href={href} className={markdownClasses.content.link} {...other}>
                {children}
            </Link>
        );
    },
    pre: ({ children }: ComponentTag) => (
        <div className={markdownClasses.content.codeBlock}>
            <pre>{children}</pre>
        </div>
    ),
    code({ className, children, node, ...other }: ComponentTag) {
        const language = /language-(\w+)/.exec(className || '');

        return language ? (
            <code {...other} className={className}>
                {children}
            </code>
        ) : (
            <code {...other} className={markdownClasses.content.codeInline}>
                {children}
            </code>
        );
    },
    h1: (props: any) => <Heading variant="h1" {...props} />,
    h2: (props: any) => <Heading variant="h2" {...props} />,
    h3: (props: any) => <Heading variant="h3" {...props} />,
    h4: (props: any) => <Heading variant="h4" {...props} />,
    h5: (props: any) => <Heading variant="h5" {...props} />,
    h6: (props: any) => <Heading variant="h6" {...props} />,
    diagram: ({ name, alt, height, width, children, captionPosition }: DiagramProps) => (
        <Diagram
            name={name}
            height={parseInt(height.replace(/[{}]/g, ''), 10)}
            width={parseInt(width.replace(/[{}]/g, ''), 10)}
            alt={alt}
            children={children}
            captionPosition={captionPosition}
        />
    ),
    diagramgroup: ({ children }: { children: React.ReactNode }) => (
        <DiagramGroup>{children}</DiagramGroup>
    ),
    intro: (props: any) => <Intro {...props} />,
    youwilllearn: (props: any) => <YouWillLearn {...props} />,
};

// ----------------------------------------------------------------------

export function DocsLandingView({ content, slug }: { content: string; slug?: string[] }) {
    return (
        <>
            <CustomBreadcrumbs
                links={[
                    { name: 'Home', href: '/' },
                    { name: 'Docs', href: '/docs' },
                    ...(slug
                        ? slug.map((item, index) => ({
                            name: item.charAt(0).toUpperCase() + item.slice(1), // Capitalize the first letter
                            href: `/docs/${slug.slice(0, index + 1).join('/')}`,
                        }))
                        : []),
                ]}
                sx={(theme) => ({
                    py: 5,
                    bgcolor: 'var(--layout-nav-bg)',
                    px: 'var(--layout-docs-content-px)',
                    ...bgGradient({
                        color: `to bottom, ${varAlpha(theme.vars.palette.background.defaultChannel, 0.9)}, ${varAlpha(theme.vars.palette.background.defaultChannel, 0.9)}`,
                        imgUrl: `${CONFIG.site.assetURL}/assets/background/background-2.webp`,
                    }),
                })}
            />
            <DocsContent>
                <Markdown
                    children={content}
                    components={components}
                    sx={(theme) => ({
                        /**
                         * Blockquote
                         */
                        '& blockquote': {
                            lineHeight: 1.5,
                            fontSize: '1.5em',
                            margin: '24px auto',
                            position: 'relative',
                            fontFamily: 'Georgia, serif',
                            padding: theme.spacing(3, 3, 3, 8),
                            color: theme.vars.palette.text.secondary,
                            borderLeft: `solid 8px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
                            [theme.breakpoints.up('md')]: {
                                width: '100%',
                                maxWidth: 640,
                            },
                            '& p': {
                                margin: 0,
                                fontSize: 'inherit',
                                fontFamily: 'inherit',
                            },
                            '&::before': {
                                left: 16,
                                top: -8,
                                display: 'block',
                                fontSize: '3em',
                                content: '"\\201C"',
                                position: 'absolute',
                                color: theme.vars.palette.text.disabled,
                            },
                        },
                        /**
                         * Code Block
                         */
                        [`& .${markdownClasses.content.codeBlock}`]: {
                            position: 'relative',
                            '& pre': {
                                overflowX: 'auto',
                                padding: theme.spacing(3),
                                color: theme.vars.palette.common.black,
                                // borderRadius: theme.shape.borderRadius,
                                backgroundColor: theme.vars.palette.background.default,
                                fontFamily: "'JetBrainsMono', monospace",
                                '& code': { fontSize: theme.typography.body2.fontSize },
                                [stylesMode.dark]: {
                                    color: theme.vars.palette.common.white,
                                    backgroundColor: theme.vars.palette.grey[800],
                                },
                            },
                        },
                    })}
                />
            </DocsContent>
        </>
    );
}
