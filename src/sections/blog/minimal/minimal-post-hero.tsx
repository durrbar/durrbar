import type { IPostItem } from 'src/types/blog';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { fDate, formatStr } from 'src/utils/format-time';

import { _socials } from 'src/_mock/zone';
import { varAlpha, bgGradient } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = {
  post: IPostItem;
};

export function MinimalPostHero({ post }: Props) {
  const theme = useTheme();
  return (
    <Box
      sx={{
        py: 20,
        position: 'relative',
        ...bgGradient({
          color: `0deg, ${varAlpha(theme.vars.palette.common.blackChannel, 0.1)}, ${varAlpha(theme.vars.palette.common.blackChannel, 0.1)}`,
          imgUrl: post?.cover?.url,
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
                {fDate(post?.created_at, formatStr.split.dateTime)}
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
