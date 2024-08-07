import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
// import { alpha, useTheme } from '@mui/material/styles';

import { varAlpha } from 'src/theme/styles';

import { Image } from 'src/components/image';

import type { AdvertisementProps } from './types';

// ----------------------------------------------------------------------

interface Props extends BoxProps {
  advertisement: AdvertisementProps;
}

export function Advertisement({ advertisement, sx, ...other }: Props) {
  // const theme = useTheme();

  return (
    <Box sx={{ position: 'relative', borderRadius: 2, overflow: 'hidden', ...sx }} {...other}>
      <Stack
        alignItems="center"
        sx={{
          p: 5,
          width: 1,
          bottom: 0,
          zIndex: 9,
          textAlign: 'center',
          position: 'absolute',
        }}
      >
        <Typography variant="h4" sx={{ color: 'primary.main' }}>
          {advertisement.title}
        </Typography>

        <Typography variant="body2" sx={{ mt: 1, mb: 3, color: 'common.white' }}>
          {advertisement.description}
        </Typography>

        <Button href={advertisement.path} variant="contained" color="primary">
          Go Now
        </Button>
      </Stack>

      <Image
        alt="advertisement"
        src={advertisement.imageUrl}
        ratio="1/1"
        slotProps={{
          overlay: {
            background: (theme) =>
              `linear-gradient(to bottom, ${varAlpha(theme.vars.palette.common.blackChannel, 0)} 0%, ${theme.vars.palette.common.black} 100%)`
          }
        }}
      />
    </Box>
  );
}
