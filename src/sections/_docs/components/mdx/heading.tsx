import React from 'react';

import Link from '@mui/material/Link';
import { Box, Typography } from '@mui/material';

import { Iconify } from 'src/components/iconify';

interface HeadingProps {
    children: React.ReactNode;
    variant: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const Heading = ({ children, variant }: HeadingProps) => {
    const id = children?.toString().toLowerCase().replace(/\s+/g, '-');

    let label = 'Link for this heading';
    if (typeof children === 'string') {
        label = `Link for ${children}`;
    }

    return (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography
                id={id}
                noWrap
                variant={variant}
                component={variant}
                sx={{
                    fontWeight: 'bold',
                    position: 'relative',
                    marginBottom: 2,
                    '&:hover a': {
                        visibility: 'visible', // Show the link on heading hover
                    },
                }}
            >
                {children}
                {(variant === 'h1' || variant === 'h2') && (
                    <Link
                        href={`#${id}`}
                        title={label}
                        aria-label={label}
                        className='mdx-header-anchor'
                        sx={{
                            color: 'text.disabled',
                            visibility: 'hidden', // Start as hidden
                            marginLeft: 2, // Optional: Add space between heading and icon
                        }}
                    >
                        <Iconify icon="mingcute:link-line" />
                    </Link>
                )}
            </Typography>
        </Box>
    );
};
