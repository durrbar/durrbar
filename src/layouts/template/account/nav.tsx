'use client';

import type { BoxProps } from '@mui/material/Box';
import type { ButtonBaseProps } from '@mui/material/ButtonBase';

import { useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Popover from '@mui/material/Popover';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemButton from '@mui/material/ListItemButton';
import ButtonBase, { buttonBaseClasses } from '@mui/material/ButtonBase';
import { useTheme, type Theme, type SxProps } from '@mui/material/styles';

import { RouterLink } from 'src/routes/components';
import { useRouter, usePathname, useActiveLink } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { varAlpha } from 'src/theme/styles';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { AnimateAvatar } from 'src/components/animate';
import { usePopover } from 'src/components/custom-popover';

import { logoutUser } from 'src/auth/context';
import { useAuthContext } from 'src/auth/hooks';

import UploadPhoto from './upload-photo';

// ----------------------------------------------------------------------

export type NavItemsProps = {
  sx?: SxProps<Theme>;
  data: {
    path?: string;
    title: string;
    icon: React.ReactNode;
  }[];
};

export function NavAccountDesktop({ data, sx }: NavItemsProps) {
  const { user, checkUserSession } = useAuthContext();

  const router = useRouter();

  const handleLogout = useCallback(async () => {
    try {
      await logoutUser();
      await checkUserSession?.();

      router.replace('/');
    } catch (error) {
      console.error(error);
      toast.error('Unable to logout!');
    }
  }, [checkUserSession, router]);

  return (
    <Stack
      sx={{
        width: 280,
        flexShrink: 0,
        borderRadius: 2,
        display: { xs: 'none', md: 'flex' },
        border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
        ...sx,
      }}
    >
      <Stack spacing={2} sx={{ p: 3, pb: 2 }}>
        <UserPhoto />
        <div>
          <Typography variant="subtitle1" noWrap sx={{ mb: 0.5 }}>
            {user?.displayName}
          </Typography>
          <Typography variant="body2" noWrap sx={{ color: 'text.secondary' }}>
            {user?.email}
          </Typography>
        </div>
      </Stack>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Box component="nav" sx={{ my: 1, px: 3 }}>
        <Box component="ul">
          {data.map((item) => (
            <Box component="li" key={item.title} sx={{ display: 'flex' }}>
              <NavItem title={item.title} path={item.path} icon={item.icon} />
            </Box>
          ))}
        </Box>
      </Box>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Box sx={{ py: 1.5, px: 3 }}>
        <NavItem title="Logout" icon={<Iconify icon="carbon:logout" />} onClick={handleLogout} />
      </Box>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Stack sx={{ my: 1, px: 2, color: 'error.main' }}>
        <ListItemButton
          sx={{
            px: 1,
            height: 44,
            borderRadius: 1,
          }}
          onClick={handleLogout}
        >
          <ListItemIcon>
            <Iconify icon="carbon:logout" />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{
              typography: 'body2',
            }}
          />
        </ListItemButton>
      </Stack>
    </Stack>
  );
}

// ----------------------------------------------------------------------

export function NavAccountPopover({ data, sx }: NavItemsProps) {
  const openMenu = usePopover();

  const pathname = usePathname();

  useEffect(() => {
    if (openMenu.open) {
      openMenu.onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <>
      <IconButton
        disableRipple
        color={openMenu.open ? 'primary' : 'inherit'}
        onClick={openMenu.onOpen}
      >
        <Iconify width={22} icon="solar:user-rounded-outline" />
      </IconButton>

      <Popover
        open={openMenu.open}
        anchorEl={openMenu.anchorEl}
        onClose={openMenu.onClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: {
              width: 220,
              [`& .${buttonBaseClasses.root}`]: {
                px: 1.5,
                py: 0.75,
                height: 'auto',
              },
              ...sx,
            },
          },
        }}
      >
        <Box component="nav">
          <Box component="ul" gap={0.5} display="flex" flexDirection="column">
            {data.map((item) => (
              <Box component="li" key={item.title} sx={{ display: 'flex' }}>
                <NavItem title={item.title} path={item.path} icon={item.icon} />
              </Box>
            ))}
          </Box>
        </Box>
        <Divider sx={{ my: 0.5, borderStyle: 'dashed' }} />
        <NavItem
          title="Logout"
          icon={<Iconify icon="carbon:logout" />}
          onClick={openMenu.onClose}
        />
      </Popover>
    </>
  );
}

// ----------------------------------------------------------------------

type NavItemProps = ButtonBaseProps & NavItemsProps['data'][number];

export function NavItem({ title, path, icon, sx, ...other }: NavItemProps) {
  const active = useActiveLink(path ?? '');

  const buttonProps = path
    ? {
      href: path,
      component: RouterLink,
    }
    : {};

  return (
    <ButtonBase
      disableRipple
      key={title}
      {...buttonProps}
      sx={{
        gap: 2,
        width: 1,
        height: 44,
        borderRadius: 1,
        typography: 'body2',
        justifyContent: 'flex-start',
        ...(active &&
          path && {
          color: 'primary.main',
          typography: 'subtitle2',
        }),
        ...sx,
      }}
      {...other}
    >
      {icon}
      {title}
    </ButtonBase>
  );
}

// ----------------------------------------------------------------------

export function UserPhoto({ sx, ...other }: BoxProps) {
  const theme = useTheme();

  const { user } = useAuthContext();

  const formOpen = useBoolean();

  return (
    <>
      <Box gap={2} display="flex" alignItems="center" sx={sx} {...other}>
        <AnimateAvatar
          width={64}
          slotProps={{
            avatar: { src: user?.photoURL, alt: user?.displayName },
            overlay: {
              border: 1,
              spacing: 2,
              color: `conic-gradient(${theme.vars.palette.primary.main}, ${theme.vars.palette.warning.main}, ${theme.vars.palette.primary.main})`,
            },
          }}
        >
          {user?.displayName?.charAt(0).toUpperCase()}
        </AnimateAvatar>
        <Box
          gap={1}
          display="flex"
          alignItems="center"
          onClick={formOpen.onTrue}
          sx={{
            cursor: 'pointer',
            typography: 'caption',
            '&:hover': { opacity: 0.72 },
          }}
        >
          <Iconify icon="solar:pen-2-outline" />
          Change photo
        </Box>
      </Box>

      <UploadPhoto onClose={formOpen.onFalse} open={formOpen.value} photoURL={user?.photoURL} />
    </>
  );
}
