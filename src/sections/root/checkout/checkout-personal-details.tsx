import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { useAuthContext } from 'src/auth/hooks';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

export default function EcommerceCheckoutPersonalDetails() {
  const { user } = useAuthContext();
  return (
    <>
      <Stack spacing={3} sx={{ px: 3 }} direction="row" alignItems="center">
        <Avatar src={user?.photo_url} alt={user?.name} sx={{ width: 100, height: 100 }} />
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
            <TextMaxLine variant="subtitle1" line={1}>
              {user?.name}
            </TextMaxLine>
            <TextMaxLine variant="body2" line={1} sx={{ color: 'text.secondary' }}>
              {user?.email}
            </TextMaxLine>
          </Stack>
        </Stack>
      </Stack>
    </>
  );
}
