import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

export default function EcommerceCheckoutPersonalDetails() {
  const { user } = useAuthContext();
  return (
    <Stack spacing={3} sx={{ px: 3 }} direction="row" alignItems="center">
      <Avatar src={user?.photoURL} alt={user?.displayName} sx={{ width: 100, height: 100 }} />
      <Stack
        direction="row"
        alignItems="center"
        sx={{
          typography: 'caption',
          cursor: 'pointer',
          '&:hover': { opacity: 0.72 },
        }}
      >
        <Stack spacing={0.5}>
          <Typography variant="subtitle1">
            {user?.displayName}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {user?.email}
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
}
