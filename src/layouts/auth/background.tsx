import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import { Alert, Container } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { varAlpha, bgGradient } from 'src/theme/styles';

import { Main } from './main';
import { HeaderBase } from '../core/header-base';
import { LayoutSection } from '../core/layout-section';

// ----------------------------------------------------------------------

type Props = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
};

export default function AuthBackgroundLayout({ children, sx }: Props) {
  const theme = useTheme();
  const mobileNavOpen = useBoolean();

  const layoutQuery: Breakpoint = 'md';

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
          <Stack
            alignItems="center"
            justifyContent="center"
            sx={{
              ...bgGradient({
                color: varAlpha(theme.vars.palette.background.defaultChannel, 0.9),
                imgUrl: '/assets/background/background-1.jpg',
              }),
              px: 2,
              py: 12,
              minHeight: '100vh',
            }}
          >
            <Stack
              spacing={4}
              sx={{
                p: 4,
                width: 1,
                mx: 'auto',
                flexShrink: 0,
                maxWidth: 400,
                borderRadius: 2,
                bgcolor: 'background.default',
                boxShadow: theme.customShadows.z24,
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              {children}
            </Stack>
          </Stack>
        </Container>
      </Main>
    </LayoutSection>
  );
}
