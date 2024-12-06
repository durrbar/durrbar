import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { ThemeMode } from '../components/theme-mode';
// ----------------------------------------------------------------------

export function FooterDocs() {
    return (
        <Stack
            spacing={2.5}
            direction="row"
            justifyContent="space-between"
            sx={{
                py: 2,
                px: 3,
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                bgcolor: 'var(--layout-docs-main-bg)',
                height: 'var(--layout-nav-horizontal-height)',
                zIndex: 'var(--layout-nav-zIndex)',
                borderTop: (theme) => `dashed 1px ${theme.vars.palette.divider}`,
            }}
        >
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                © 2020&nbsp;-&nbsp;{new Date().getFullYear()} All rights reserved
            </Typography>

            <ThemeMode />
        </Stack>
    );
}
