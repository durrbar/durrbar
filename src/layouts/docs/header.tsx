// @mui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Badge, { badgeClasses } from '@mui/material/Badge';
// hooks
import { useOffSetTop } from 'src/hooks/use-off-set-top';
import { useResponsive } from 'src/hooks/use-responsive';
// theme
import { bgBlur } from 'src/theme/css';
// routes
import { paths } from 'src/routes/paths';
// components
import Logo from 'src/components/logo';
import Label from 'src/components/label';
//
import { HEADER } from '../config-layout';
import { navConfig } from '../../constants/navigation/main-old-config-navigation';
import NavMobile from '../main/nav/mobile';
import NavDesktop from '../main/nav/desktop';
//
import { SettingsButton, HeaderShadow, LoginButton, AccountPopover } from '../_common';
import { IconButton } from '@mui/material';
import SvgColor from 'src/components/svg-color';
import { assetsUrl } from 'src/config-global';
import { RouterLink } from 'src/routes/components';
import Iconify from 'src/components/iconify/iconify';

// ----------------------------------------------------------------------

type Props = {
  onOpenNav?: VoidFunction;
};

export default function Header({ onOpenNav }: Props) {
  const theme = useTheme();

  const mdUp = useResponsive('up', 'md');

  const lgUp = useResponsive('up', 'lg');

  const offsetTop = useOffSetTop(HEADER.H_DESKTOP);

  return (
    <AppBar>
      <Toolbar
        sx={{
          height: {
            display: 'flex',
            alignItems: 'center',
            xs: HEADER.H_MOBILE,
            md: HEADER.H_DESKTOP_OFFSET,
          },
          transition: theme.transitions.create(['height'], {
            easing: theme.transitions.easing.easeInOut,
            duration: theme.transitions.duration.shorter,
          }),
          color: 'text.primary',
          ...bgBlur({ color: theme.palette.background.default }),
          borderBottom: (theme) => `dashed 1px ${theme.palette.divider}`,
        }}
      >
        <Logo />

        <Box sx={{ flexGrow: 1 }} />

        <Stack alignItems="center" direction="row">
          <Button
            sx={{ mr: 1 }}
            variant="soft"
            color="primary"
            size="small"
            rel="noopener"
            LinkComponent={RouterLink}
            href={paths.eCommerce.product.root}
          >
            <Iconify icon="solar:cart-bold" />
            &nbsp;{' Shop'}
          </Button>

          {!lgUp && (
            <IconButton onClick={onOpenNav}>
              <SvgColor src={`${assetsUrl}/assets/icons/navbar/ic_menu_item.svg`} />
            </IconButton>
          )}

          <AccountPopover />
        </Stack>
      </Toolbar>

      <HeaderShadow
        sx={{
          borderBottom: (theme) => `solid 10px ${theme.palette.primary.darker}`,
          borderTop: (theme) => `solid 10px ${theme.palette.error.darker}`,
        }}
      />
    </AppBar>
  );
}
