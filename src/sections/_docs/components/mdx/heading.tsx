import React from 'react';

import Link from '@mui/material/Link';
import LinkIcon from '@mui/icons-material/Link';
import { Box, Typography } from '@mui/material';

interface HeadingProps {
    children: React.ReactNode;
    variant: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const Heading = ({ children, variant }: HeadingProps) => {
    const id = children?.toString().toLowerCase().replace(/\s+/g, '-');

    return (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography
                id={id}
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
                        aria-label={`Link for ${children}`}
                        sx={{
                            color: 'text.secondary',
                            visibility: 'hidden', // Start as hidden
                            marginLeft: 1, // Optional: Add space between heading and icon
                        }}
                    >
                        <LinkIcon />
                    </Link>
                )}
            </Typography>
        </Box>
    );
};
