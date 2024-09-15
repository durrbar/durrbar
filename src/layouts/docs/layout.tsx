'use client';

import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import Alert from '@mui/material/Alert';
import { useTheme } from '@mui/material/styles';

import { useBoolean } from 'src/hooks/use-boolean';

import { allLangs } from 'src/locales';
import { _contacts, _notifications } from 'src/_mock';
import { varAlpha, stylesMode } from 'src/theme/styles';

import { navSectionCssVars } from 'src/components/nav-section';
import { type NavSectionProps } from 'src/components/nav-section';

import { Main } from './main';
import { FooterDocs } from './footer';
import { NavMobile } from './nav-mobile';
import { layoutClasses } from '../classes';
import { Sidebar } from './sidebar/sidebar';
import { NavVertical } from './nav-vertical';
import { HeaderBase } from '../core/header-base';
import { _workspaces } from '../config-nav-workspace';
import { LayoutSection } from '../core/layout-section';
import { navData as docsNavData } from '../config-nav-docs';
// ----------------------------------------------------------------------

type DocsLayoutProps = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
  data?: {
    nav?: NavSectionProps['data'];
  };
};

export function DocsLayout({ sx, children, data }: DocsLayoutProps) {
  const theme = useTheme();

  const {
    vars: { palette },
  } = theme;

  const mobileNavOpen = useBoolean();

  const layoutQuery: Breakpoint = 'lg';

  const navData = data?.nav ?? docsNavData;

  return (
    <>
      <NavMobile data={navData} open={mobileNavOpen.value} onClose={mobileNavOpen.onFalse} />

      <LayoutSection
        /** **************************************
         * Header
         *************************************** */
        headerSection={
          <HeaderBase
            disableElevation
            layoutQuery={layoutQuery}
            onOpenNav={mobileNavOpen.onTrue}
            data={{
              nav: navData,
              langs: allLangs,
              contacts: _contacts,
              workspaces: _workspaces,
              notifications: _notifications,
            }}
            slotsDisplay={{
              signIn: false,
              docs: false,
              helpLink: false,
              workspaces: false,
              account: false,
            }}
            slots={{
              topArea: (
                <Alert severity="info" sx={{ display: 'none', borderRadius: 0 }}>
                  This is an info Alert.
                </Alert>
              ),
              bottomArea: null,
            }}
            slotProps={{
              toolbar: {
                sx: {
                  [`& [data-slot="logo"]`]: {
                    display: { xs: 'block', lg: 'none' },
                  },
                  [`& [data-area="right"]`]: {
                    gap: { xs: 0, sm: 0.75 },
                  },
                },
              },
              container: {
                maxWidth: false,
                sx: {
                  ...{ px: { [layoutQuery]: 5 } },
                },
              },
            }}
            sx={{ width: 1 }}
          />
        }
        /** **************************************
         * Sidebar
         *************************************** */
        sidebarSection={
          <NavVertical
            data={navData}
            layoutQuery={layoutQuery}
            cssVars={{ ...navSectionCssVars.docs(theme) }}
          />
        }
        /** **************************************
         * Footer
         *************************************** */
        footerSection={<FooterDocs />}
        /** **************************************
         * Sidebar
         *************************************** */
        rightSidebarSection={<Sidebar />}
        /** **************************************
         * Style
         *************************************** */
        cssVars={{
          '--layout-transition-easing': 'linear',
          '--layout-transition-duration': '120ms',
          '--layout-nav-mini-width': '88px',
          '--layout-nav-vertical-width': '280px',
          '--layout-nav-horizontal-height': '64px',
          '--layout-docs-content-pt': theme.spacing(1),
          '--layout-docs-content-pb': theme.spacing(8),
          '--layout-docs-content-px': theme.spacing(8),
          //
          '--layout-nav-bg': palette.background.default,
          '--layout-nav-border-color': 'transparent',
          '--layout-docs-main-bg': palette.background.neutral,
          '--layout-nav-horizontal-bg': varAlpha(palette.background.defaultChannel, 0.8),
          '--layout-nav-text-primary-color': palette.text.primary,
          '--layout-nav-text-secondary-color': palette.text.secondary,
          '--layout-nav-text-disabled-color': palette.text.disabled,
          [stylesMode.dark]: {
            '--layout-nav-bg': palette.background.paper,
            '--layout-nav-border-color': 'transparent',
            '--layout-docs-main-bg': palette.background.default,
            '--layout-nav-horizontal-bg': varAlpha(palette.background.defaultChannel, 0.96),
          },
        }}
        sx={{
          [`& .${layoutClasses.hasSidebar}`]: {
            [theme.breakpoints.up(layoutQuery)]: {
              transition: theme.transitions.create(['padding-left'], {
                easing: 'var(--layout-transition-easing)',
                duration: 'var(--layout-transition-duration)',
              }),
              pl: 'var(--layout-nav-vertical-width)',
            },
          },
          [`& .${layoutClasses.hasRightSidebar}`]: {
            [theme.breakpoints.up(layoutQuery)]: {
              transition: theme.transitions.create(['padding-right'], {
                easing: 'var(--layout-transition-easing)',
                duration: 'var(--layout-transition-duration)',
              }),
              pr: 'var(--layout-nav-vertical-width)',
            },
          },
          ...sx,
        }}
      >
        <Main>
          {children}
        </Main>
      </LayoutSection>
    </>
  );
}
