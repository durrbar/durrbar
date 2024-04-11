import Header from './header';
import NavDocs from './navigation';

import { HEADER, NAV } from '../config-layout';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { ThemeMode } from '../_common';
import { useBoolean } from 'src/hooks/use-boolean';
import { useResponsive } from 'src/hooks/use-responsive';
// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

const SPACING = 10;

export default function DocsLayout({ children }: Props) {
  const nav = useBoolean();

  const lgUp = useResponsive('up', 'lg');

  const renderNavDocs = <NavDocs openNav={nav.value} onCloseNav={nav.onFalse} />;

  return (
    <>
      <Header onOpenNav={nav.onTrue} />

      <Box
        sx={{
          minHeight: 1,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
        }}
      >
        {renderNavDocs}

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minHeight: 1,
            display: 'flex',
            flexDirection: 'column',
            ...(!lgUp && {
              pt: `${HEADER.H_MOBILE + SPACING}px`,
            }),
            ...(lgUp && {
              pt: `${HEADER.H_DESKTOP + SPACING}px`,
              width: `calc(100% - ${NAV.W_VERTICAL}px)`,
            }),
          }}
        >
          <Stack
            sx={{
              ...(!lgUp && {
                px: 4,
              }),
              ...(lgUp && {
                px: 8,
              }),
            }}
          >
            {children}
          </Stack>

          <Stack
            spacing={2.5}
            direction="row"
            justifyContent="space-between"
            sx={{
              py: 2,
              px: 3,
              mt: `${HEADER.H_DESKTOP + SPACING}px`,
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              borderTop: (theme) => `dashed 1px ${theme.palette.divider}`,
            }}
          >
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              © 2020&nbsp;-&nbsp;{new Date().getFullYear()} All rights reserved
            </Typography>

            <ThemeMode />
          </Stack>
        </Box>
      </Box>
    </>
  );
}
