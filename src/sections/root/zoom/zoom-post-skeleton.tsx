import Stack from '@mui/material/Stack';

import TextMaxLine from 'src/components/text-max-line';
import Skeleton from '@mui/material/Skeleton';

// ----------------------------------------------------------------------

export default function ZoomPostSkeleton() {
  return (
    <Stack sx={{ borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
      <Skeleton variant="rounded" width={'100%'} height={520} />

      <Stack
        justifyContent="space-between"
        sx={{
          p: 5,
          height: 1,
          zIndex: 9,
          position: 'absolute',
          color: 'common.white',
        }}
      >
        <Stack spacing={2}>
          <Skeleton variant="text" width="40%" height={20} />

          <TextMaxLine variant="h4">
            <Skeleton />
          </TextMaxLine>
        </Stack>

        <Stack direction="row" alignItems="center" sx={{ typography: 'body2' }}>
          <Skeleton
            variant="circular"
            sx={{
              mr: 1,
              width: 40,
              height: 40,
            }}
          />
          <Skeleton variant="text" width="6rem" height={20} />
        </Stack>
      </Stack>
    </Stack>
  );
}
