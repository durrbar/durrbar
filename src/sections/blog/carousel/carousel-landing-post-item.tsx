import type { IPostItem } from 'src/types/blog';
import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { fDate } from 'src/utils/format-time';

import { varAlpha } from 'src/theme/styles';

import { Image } from 'src/components/image';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  post: IPostItem;
};

export function CarouselLandingPostItem({ post, sx, ...other }: Props) {
  return (
    <Box sx={{ position: 'relative', ...sx }} {...other}>
      <Stack
        sx={{
          width: 1,
          height: 1,
          zIndex: 9,
          display: 'flex',
          textAlign: 'center',
          position: 'absolute',
          alignItems: 'center',
          color: 'common.white',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ mx: 'auto', maxWidth: 400 }}>
          <Typography variant="body2" sx={{ color: 'primary.main' }}>
            {fDate(post.createdAt)}
          </Typography>

          <Typography variant="h3" sx={{ mt: 1, mb: 5 }}>
            {post.title}
          </Typography>

          <Typography sx={{ opacity: 0.72, mb: 10 }}>{post.description}</Typography>

          <Fab component={RouterLink} href={paths.posts.details(post.slug)}>
            <Iconify icon="solar:alt-arrow-right-outline" />
          </Fab>
        </Box>
      </Stack>

      <Image
        alt={post.title}
        src={post.coverUrl}
        slotProps={{
          overlay: {
            backgroundImage: (theme) =>
              `linear-gradient(to bottom, ${varAlpha(theme.vars.palette.common.blackChannel, 0)} 0%, ${theme.vars.palette.common.black
              } 75%)`,
          },
        }}
        sx={{
          width: 1,
          height: { xs: 720, md: 960 },
        }}
      />
    </Box>
  );
}
