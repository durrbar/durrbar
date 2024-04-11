// @mui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
// hooks
import { useOffSetTop } from 'src/hooks/use-off-set-top';
import { useResponsive } from 'src/hooks/use-responsive';
// theme
import { bgBlur } from 'src/theme/css';
// components
import Logo from 'src/components/logo';
//
import { HEADER } from '../config-layout';
import { navConfig } from '../../constants/navigation/main-config-navigation';
import NavMobile from './nav/mobile';
import NavDesktop from './nav/desktop';
//
import { HeaderShadow, AccountPopover } from '../_common';
import { Button } from '@mui/material';
import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

type Props = {
  headerOnDark: boolean;
};

// ----------------------------------------------------------------------

export default function Header({ headerOnDark }: Props) {
  const theme = useTheme();

  const mdUp = useResponsive('up', 'md');

  const offsetTop = useOffSetTop(HEADER.H_DESKTOP);

  return (
    <AppBar>
      <Toolbar
        disableGutters
        sx={{
          height: {
            xs: HEADER.H_MOBILE,
            md: HEADER.H_DESKTOP,
          },
          transition: theme.transitions.create(['height', 'background-color'], {
            easing: theme.transitions.easing.easeInOut,
            duration: theme.transitions.duration.shorter,
          }),
          ...(headerOnDark && {
            color: 'common.white',
          }),
          ...(offsetTop && {
            ...bgBlur({ color: theme.palette.background.default }),
            color: 'text.primary',
            height: {
              md: HEADER.H_DESKTOP_OFFSET,
            },
          }),
        }}
      >
        <Container sx={{ height: 1, display: 'flex', alignItems: 'center' }}>
          <Logo />

          <Box sx={{ flexGrow: 1 }} />

          {mdUp && <NavDesktop data={navConfig} sx={{ mr: 2.5 }} />}

          <Stack alignItems="center" direction="row" spacing={{ xs: 0.5, md: 1 }}>
            {mdUp && (
              <Button
                LinkComponent={RouterLink}
                sx={{ mr: { md: 2 } }}
                size="small"
                variant="soft"
                color="primary"
                rel="noopener"
                href={paths.docs.root}
              >
                Docs
              </Button>
            )}

            {!mdUp && <NavMobile data={navConfig} />}

            <AccountPopover />
          </Stack>
        </Container>
      </Toolbar>

      {offsetTop && (
        <HeaderShadow
          sx={{
            borderBottom: (theme) => `solid 10px ${theme.palette.primary.darker}`,
            borderTop: (theme) => `solid 10px ${theme.palette.error.darker}`,
          }}
        />
      )}
    </AppBar>
  );
}
