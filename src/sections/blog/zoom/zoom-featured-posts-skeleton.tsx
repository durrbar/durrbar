import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import Container from '@mui/material/Container';


// ----------------------------------------------------------------------

type Props = {
  largePost?: boolean;
};

export function ZoomFeaturedPostItemSkeleton({ largePost }: Props) {
  return (
    <Stack sx={{ borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
      <Skeleton variant="rounded" width="100%" height={largePost ? 520 : 250} />

      <Stack
        spacing={1}
        sx={{
          p: 3,
          bottom: 0,
          zIndex: 9,
          width: 1,
          position: 'absolute',
          color: 'common.white',
          ...(largePost && {
            p: { xs: 3, md: 5 },
          }),
        }}
      >
        <Skeleton variant="text" width="40%" height={20} />

        <Skeleton
          variant="text"
          sx={{
            typography: 'h6',
            ...(largePost && {
              typography: { xs: 'h6', md: 'h4' },
            }),
          }}
        />

        {largePost && (
          <>
            <Skeleton variant="text" width="100%" height={25} />
            <Skeleton variant="text" width="40%" height={25} />
          </>
        )}

        <Stack direction="row" alignItems="center" sx={{ typography: 'body2', pt: 1.5 }}>
          <Skeleton
            variant="circular"
            sx={{
              mr: 1,
              width: 32,
              height: 32,
              ...(largePost && {
                width: { xs: 32, md: 40 },
                height: { xs: 32, md: 40 },
              }),
            }}
          />
          <Skeleton variant="text" width="6rem" height={20} />
        </Stack>
      </Stack>
    </Stack>
  );
}

export function ZoomFeaturedPostsSkeleton() {
  return (
    <Container
      sx={{
        pt: { xs: 5, md: 5 },
        pb: 10,
      }}
    >
      <Box
        sx={{
          gap: 3,
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          },
        }}
      >
        <ZoomFeaturedPostItemSkeleton largePost />

        <Box
          sx={{
            gap: 3,
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
            },
          }}
        >
          {[...Array(6)].map((_, index) => (
            <ZoomFeaturedPostItemSkeleton key={index} />
          ))}
        </Box>
      </Box>
    </Container>
  );
}
