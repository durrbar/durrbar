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
import { navConfig } from '../main/config-navigation';
import NavMobile from '../main/nav/mobile';
import NavDesktop from '../main/nav/desktop';
//
import { SettingsButton, HeaderShadow, LoginButton } from '../_common';
import { IconButton } from '@mui/material';
import SvgColor from 'src/components/svg-color';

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
        disableGutters
        sx={{
          height: {
            xs: HEADER.H_MOBILE,
            md: HEADER.H_DESKTOP,
          },
          transition: theme.transitions.create(['height'], {
            easing: theme.transitions.easing.easeInOut,
            duration: theme.transitions.duration.shorter,
          }),
          ...(offsetTop && {
            ...bgBlur({
              color: theme.palette.background.default,
            }),
            height: {
              md: HEADER.H_DESKTOP_OFFSET,
            },
          }),
          mx: 3
        }}
      >
        {/* <Container sx={{ height: 1, display: 'flex', alignItems: 'center' }}> */}
          
        {mdUp && <Logo />}
        
        {!lgUp && (
        <IconButton onClick={onOpenNav}>
          <SvgColor src="/assets/icons/navbar/ic_menu_item.svg" />
        </IconButton>
      )}

          <Box sx={{ flexGrow: 1 }} />

          <Stack alignItems="center" 
          direction={{ xs: 'row', md: 'row' }}>

           <SettingsButton
              sx={{
                ml: { xs: 1, md: 0 },
                mr: { md: 2 },
              }}
            />

            <Button variant="contained" sx={{ mr: 1, }} color="primary" rel="noopener" href={paths.product.root}>
              Shop
            </Button>
            
            {mdUp && <LoginButton />}

            

          </Stack>
        {/* </Container> */}
      </Toolbar>

      {offsetTop && <HeaderShadow />}
    </AppBar>
  );
}