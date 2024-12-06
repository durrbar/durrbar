'use client';

import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import Alert from '@mui/material/Alert';

import { useBoolean } from 'src/hooks/use-boolean';

import { HeaderBase } from 'src/layouts/core/header-base';

import { Section } from './section';
import { Main, Content } from './main';
import { LayoutSection } from '../../core/layout-section';

// ----------------------------------------------------------------------

export type AuthIllustrationLayoutProps = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
  header?: {
    sx?: SxProps<Theme>;
  };
};

export function AuthIllustrationLayout({ sx, children, header }: AuthIllustrationLayoutProps) {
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
        '--layout-auth-content-width': '380px',
      }}
    >
      <Main layoutQuery={layoutQuery}>
        <Section layoutQuery={layoutQuery} />
        <Content layoutQuery={layoutQuery}>{children}</Content>
      </Main>
    </LayoutSection>
  );
}
