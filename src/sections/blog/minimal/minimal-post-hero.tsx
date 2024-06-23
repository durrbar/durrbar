import type { IPostItem } from 'src/types/blog';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { alpha, useTheme } from '@mui/material/styles';

import { fDate } from 'src/utils/format-time';

import { _socials } from 'src/_mock/zone';
import { bgGradient } from 'src/theme/css';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = {
  post: IPostItem;
  loading?: boolean;
};

export default function MinimalPostHero({ post, loading }: Props) {
  const theme = useTheme();
  if (loading) {
    return (
      <Box
        sx={{
          py: 20,
          position: 'relative',
          ...bgGradient({
            startColor: `${alpha(theme.palette.common.black, 0)} 0%`,
            endColor: `${theme.palette.common.black} 75%`,
            imgUrl: 'placeholder_cover_url',
          }),
        }}
      >
        <Container>
          <Grid container spacing={3}>
            <Grid xs={12} md={6}>
              <Stack
                spacing={3}
                alignItems={{
                  xs: 'center',
                  md: 'flex-start',
                }}
                sx={{
                  color: 'common.white',
                  textAlign: {
                    xs: 'center',
                    md: 'left',
                  },
                }}
              >
                <Skeleton variant="text" width={100} />

                <Skeleton variant="text" width={300} />

                <Skeleton variant="text" width={100} />

                <Stack direction="row" spacing={1}>
                  <Skeleton variant="circular" width={32} height={32} />
                  <Skeleton variant="circular" width={32} height={32} />
                  <Skeleton variant="circular" width={32} height={32} />
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    );
  }
  return (
    <Box
      sx={{
        py: 20,
        position: 'relative',
        ...bgGradient({
          startColor: `${alpha(theme.palette.common.black, 0)} 0%`,
          endColor: `${theme.palette.common.black} 75%`,
          imgUrl: post?.cover.url,
        }),
      }}
    >
      <Container>
        <Grid container spacing={3}>
          <Grid xs={12} md={6}>
            <Stack
              spacing={3}
              alignItems={{
                xs: 'center',
                md: 'flex-start',
              }}
              sx={{
                color: 'common.white',
                textAlign: {
                  xs: 'center',
                  md: 'left',
                },
              }}
            >
              <Typography variant="body2" sx={{ opacity: 0.72 }}>
                {post?.duration}
              </Typography>

              <Typography variant="h2" component="h1">
                {post?.title}
              </Typography>

              <Typography variant="caption" sx={{ opacity: 0.72 }}>
                {fDate(post?.created_at, 'dd/MM/yyyy p')}
              </Typography>

              <Stack direction="row">
                {_socials.map((social) => (
                  <IconButton key={social.value}>
                    <Iconify icon={social.icon} sx={{ color: social.color }} />
                  </IconButton>
                ))}
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
