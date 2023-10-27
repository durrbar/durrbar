import { m } from 'framer-motion';
// @mui
import { alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
// auth
import { useAuthContext } from 'src/auth/hooks';
// components
import { varHover } from 'src/components/animate';
import { useSnackbar } from 'src/components/snackbar';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function AccountPopover() {
  const router = useRouter();

  const { user, authenticated, logout } = useAuthContext();

  const { enqueueSnackbar } = useSnackbar();

  const popover = usePopover();

  const { t } = useLocales();

  const searchParams = new URLSearchParams({ returnTo: window.location.pathname }).toString();

  const {
    auth: { login, register },
  } = paths;

  const handleLogout = async () => {
    try {
      await logout();
      popover.onClose();
      router.replace('/');
    } catch (error) {
      console.error(error);
      enqueueSnackbar('Unable to logout!', { variant: 'error' });
    }
  };

  const handleClickItem = (path: string) => {
    popover.onClose();
    router.push(path);
  };

  const OPTIONS = [
    {
      label: t('accountPopover.home'),
      linkTo: '/',
    },
    {
      label: t('accountPopover.profile'),
      linkTo: paths.dashboard.user.profile,
    },
    {
      label: t('accountPopover.account'),
      linkTo: paths.account.personal,
    },
  ];

  const onAuthenticated = (
    <CustomPopover open={popover.open} onClose={popover.onClose} sx={{ width: 200, p: 0 }}>
      <Box sx={{ p: 2, pb: 1.5 }}>
        <Typography variant="subtitle2" noWrap>
          {user?.displayName}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
          {user?.email}
        </Typography>
      </Box>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Stack sx={{ p: 1 }}>
        {OPTIONS.map((option) => (
          <MenuItem key={option.label} onClick={() => handleClickItem(option.linkTo)}>
            {option.label}
          </MenuItem>
        ))}
        {user?.role === 'admin' && (
          <MenuItem onClick={() => handleClickItem(paths.dashboard.root)}>
            {t('accountPopover.dashboard')}
          </MenuItem>
        )}
      </Stack>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <MenuItem
        onClick={handleLogout}
        sx={{ m: 1, fontWeight: 'fontWeightBold', color: 'error.main' }}
      >
        {t('accountPopover.logout')}
      </MenuItem>
    </CustomPopover>
  );

  const onUnAuthenticated = (
    <CustomPopover open={popover.open} onClose={popover.onClose} sx={{ width: 150, p: 0, py: 1.5 }}>
      <Divider sx={{ borderStyle: 'dashed' }} />
      <MenuItem
        onClick={() => router.push(`${login}?${searchParams}`)}
        sx={{ m: 1, fontWeight: 'fontWeightBold', color: 'primary.main' }}
      >
        {t('accountPopover.login')}
      </MenuItem>

      <MenuItem
        onClick={() => router.push(`${register}?${searchParams}`)}
        sx={{ m: 1, fontWeight: 'fontWeightBold', color: 'error.main' }}
      >
        {t('accountPopover.register')}
      </MenuItem>
      <Divider sx={{ borderStyle: 'dashed' }} />
    </CustomPopover>
  );

  return (
    <>
      <IconButton
        component={m.button}
        whileTap="tap"
        whileHover="hover"
        variants={varHover(1.05)}
        onClick={popover.onOpen}
        sx={{
          width: 34,
          height: 34,
          background: (theme) => alpha(theme.palette.grey[500], 0.08),
          ...(popover.open && {
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
          }),
        }}
      >
        <Avatar
          src={user?.photoURL}
          alt={user?.displayName}
          sx={{
            width: 30,
            height: 30,
            border: (theme) => `solid 2px ${theme.palette.background.default}`,
          }}
        />
      </IconButton>

      {authenticated ? onAuthenticated : onUnAuthenticated}
    </>
  );
}
