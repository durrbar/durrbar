// @mui
import type { Theme, SxProps } from '@mui/material/styles';

import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';
// routes
import { RouterLink } from 'src/routes/components';

// config
import { PATH_AFTER_LOGIN } from 'src/config-global';

//
import { useAuthContext } from '../../auth/hooks';

// ----------------------------------------------------------------------

type Props = {
  sx?: SxProps<Theme>;
};

export default function LoginButton({ sx }: Props) {
  // Logic here to get current user role
  const { user } = useAuthContext();

  // const currentRole = 'user';
  const currentRole = user?.role; // admin;

  const { authenticated } = useAuthContext();

  if (authenticated) {
    if (currentRole === 'admin') {
      return (
        <Button
          component={RouterLink}
          href={paths.dashboard.root}
          variant="outlined"
          sx={{ mr: 1, ...sx }}
        >
          Dashboard
        </Button>
      );
    }

    return (
      <Button
        component={RouterLink}
        href={paths.dashboard.user.account}
        variant="outlined"
        sx={{ mr: 1, ...sx }}
      >
        Account
      </Button>
    );
  }

  return (
    <Button component={RouterLink} href={PATH_AFTER_LOGIN} variant="outlined" sx={{ mr: 1, ...sx }}>
      Login
    </Button>
  );
}
