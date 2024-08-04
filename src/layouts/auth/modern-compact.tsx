import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { Alert, Container } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { Main } from './main';
import { HeaderBase } from '../core/header-base';
import { LayoutSection } from '../core/layout-section';

// ----------------------------------------------------------------------

type Props = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
};

export default function AuthModernCompactLayout({ children, sx }: Props) {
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
          disableGutters
          sx={{
            minHeight: 1,
            minWidth: 1
          }}
        >
          <Box
            component="main"
            sx={{
              display: 'flex',
              minHeight: '100vh',
              textAlign: 'center',
              position: 'relative',
              alignItems: 'center',
              justifyContent: 'center',
              '&:before': {
                width: 1,
                height: 1,
                zIndex: -1,
                content: "''",
                opacity: 0.24,
                position: 'absolute',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center center',
                backgroundImage: 'url(/assets/background/background-4.jpg)',
              },
            }}
          >
            <Card
              sx={{
                py: 5,
                px: 3,
                maxWidth: 420,
              }}
            >
              {children}
            </Card>
          </Box>
        </Container>
      </Main>
    </LayoutSection>
  );
}
