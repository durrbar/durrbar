import type { BoxProps } from '@mui/material/Box';
import type { IRatingItem } from 'src/types/product';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { fShortenNumber } from 'src/utils/format-number';

import { Iconify } from 'src/components/iconify';


// ----------------------------------------------------------------------

type Props = BoxProps & {
  ratings: IRatingItem[];
}

export function ReviewProgress({ ratings, ...other }: Props) {
  const totals = ratings.map((rating) => rating.count).reduce(
    (accumulator: number, curr: number) => accumulator + curr
  );

  return (
    <Box gap={2} display="flex" flexDirection="column" {...other}>
      {ratings.map((rating, index) => (
        <Box key={rating.count} display="flex" alignItems="center">
          <Box sx={{ mr: 0.5, width: 12, textAlign: 'center', typography: 'subtitle2' }}>
            {index + 1}
          </Box>

          <Iconify width={16} icon="eva:star-fill" />

          <LinearProgress
            color="inherit"
            variant="determinate"
            value={(rating.count / totals) * 100}
            sx={{ mx: 2, width: 1, height: 6 }}
          />

          <Typography variant="body2" sx={{ minWidth: 40, color: 'text.disabled' }}>
            {fShortenNumber(rating.count)}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
