import type { IPostAuthor } from 'src/types/blog';

import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { fDate } from 'src/utils/format-time';

import { _socials } from 'src/_mock/zone';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = {
  author: IPostAuthor;
  loading?: boolean;
};

export default function PostAuthor({ author, loading }: Props) {
  if (loading) {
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

  return (
    <Stack
      direction="row"
      spacing={{ xs: 3, md: 4 }}
      sx={{
        py: { xs: 5, md: 4 },
      }}
    >
      <Avatar src={author?.photo_url} sx={{ width: 96, height: 96 }} />

      <Stack spacing={2}>
        <Stack
          spacing={2}
          alignItems={{ md: 'center' }}
          direction={{ xs: 'column', md: 'row' }}
          justifyContent={{ md: 'space-between' }}
        >
          <Stack spacing={0.5}>
            <Typography variant="h5">{author?.name}</Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              HR Manager
            </Typography>
          </Stack>

          <Stack direction="row">
            {_socials.map((social) => (
              <IconButton key={social.value}>
                <Iconify icon={social.icon} sx={{ color: social.color }} />
              </IconButton>
            ))}
          </Stack>
        </Stack>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Integer tincidunt. Nullam dictum felis eu pede mollis pretium. Maecenas ullamcorper, dui
          et placerat feugiat, eros pede varius nisi, condimentum viverra felis nunc et lorem.
        </Typography>

        <Typography variant="caption" sx={{ color: 'text.disabled' }}>
          Member since {fDate(author?.created_at)}
        </Typography>
      </Stack>
    </Stack>
  );
}
