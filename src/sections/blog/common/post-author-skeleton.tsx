import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';

export default function PostAuthorSkeleton() {
  return (
    <Stack
      direction="row"
      spacing={{ xs: 3, md: 4 }}
      sx={{
        py: { xs: 5, md: 10 },
      }}
    >
      <Skeleton variant="circular" width={96} height={96} />

      <Stack spacing={2}>
        <Stack
          spacing={1}
          alignItems={{ md: 'center' }}
          direction={{ xs: 'column', md: 'row' }}
          justifyContent={{ md: 'space-between' }}
        >
          <Stack spacing={0.5}>
            <Skeleton variant="text" width={200} />

            <Skeleton variant="text" width={150} />
          </Stack>

          <Stack direction="row" spacing={0.5}>
            {[1, 2, 3].map((index) => (
              <Skeleton key={index} variant="circular" width={32} height={32} />
            ))}
          </Stack>
        </Stack>

        <Skeleton variant="text" width="80%" />

        <Skeleton variant="text" width="30%" />
      </Stack>
    </Stack>
  );
}
