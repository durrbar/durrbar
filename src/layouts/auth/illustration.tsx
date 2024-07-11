'use client';

import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import Image from 'next/image';

import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import { useBoolean } from 'src/hooks/use-boolean';
import { useResponsive } from 'src/hooks/use-responsive';

import { Main } from './main';
import { HeaderBase } from '../core/header-base';
import { LayoutSection } from '../core/layout-section';

// ----------------------------------------------------------------------

type Props = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
};

export default function AuthIllustrationLayout({ sx, children }: Props) {
  const mdUp = useResponsive('up', 'md');

  const layoutQuery: Breakpoint = 'md';

  const mobileNavOpen = useBoolean();

  return (
    <LayoutSection
      headerSection={
        /** **************************************
         * Header
         *************************************** */
        <HeaderBase
          disableElevation
          layoutQuery={layoutQuery}
          onOpenNav={mobileNavOpen.onTrue}
          slotsDisplay={{
            signIn: false,
            account: false,
            docs: false,
            contacts: false,
            searchbar: false,
            workspaces: false,
            menuButton: false,
            localization: false,
            notifications: false,
          }}
          slots={{
            topArea: (
              <Alert severity="info" sx={{ display: 'none', borderRadius: 0 }}>
                This is an info Alert.
              </Alert>
            ),
          }}
          slotProps={{ container: { maxWidth: false } }}
          sx={{ position: { [layoutQuery]: 'fixed' } }}
        />
      }
      /** **************************************
       * Footer
       *************************************** */
      footerSection={null}
      /** **************************************
       * Style
       *************************************** */
      sx={sx}
      cssVars={{
        '--layout-auth-content-width': '420px',
      }}
    >
      <Main layoutQuery={layoutQuery}>
        <Container
          sx={{
            pb: 10,
            minHeight: 1,
            pt: { xs: 12, md: 21 },
          }}
        >
          <Grid container columnSpacing={{ md: 5 }} justifyContent="space-between">
            {mdUp && (
              <Grid xs={12} md={7}>
                <Image
                  width={650}
                  height={650}
                  alt="login"
                  src="/assets/illustrations/auth/security.svg"
                />
              </Grid>
            )}

            <Grid xs={12} md={5} lg={4}>
              <Stack
                spacing={4}
                sx={{
                  p: 4,
                  borderRadius: 2,
                  textAlign: { xs: 'center', md: 'left' },
                  boxShadow: (theme) => theme.customShadows.z24,
                }}
              >
                {children}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Main>
    </LayoutSection>
  );
}
