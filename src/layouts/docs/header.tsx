// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import { IconButton } from '@mui/material';
import Toolbar from '@mui/material/Toolbar';
import { useTheme } from '@mui/material/styles';

// routes
import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

// hooks
// import { useOffSetTop } from 'src/hooks/use-off-set-top';
import { useResponsive } from 'src/hooks/use-responsive';

// theme
import { bgBlur } from 'src/theme/css';

// components
import Logo from 'src/components/logo';
import SvgColor from 'src/components/svg-color';
import Iconify from 'src/components/iconify/iconify';

//
import { HEADER } from '../config-layout';
//
import { HeaderShadow, AccountPopover } from '../_common';

// ----------------------------------------------------------------------

type Props = {
  onOpenNav?: VoidFunction;
};

export default function Header({ onOpenNav }: Props) {
  const theme = useTheme();

  // const mdUp = useResponsive('up', 'md');

  const lgUp = useResponsive('up', 'lg');

  // const offsetTop = useOffSetTop(HEADER.H_DESKTOP);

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
          borderBottom: () => `dashed 1px ${theme.palette.divider}`,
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
              <SvgColor src="/assets/icons/navbar/ic_menu_item.svg" />
            </IconButton>
          )}

          <AccountPopover />
        </Stack>
      </Toolbar>

      <HeaderShadow
        sx={{
          borderBottom: () => `solid 10px ${theme.palette.primary.darker}`,
          borderTop: () => `solid 10px ${theme.palette.error.darker}`,
        }}
      />
    </AppBar>
  );
}
