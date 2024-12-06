import type { Theme, SxProps } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { fShortenNumber } from 'src/utils/format-number';

import { Iconify } from 'src/components/iconify';

import { ReviewProgress } from '../common/review-progress';

// ----------------------------------------------------------------------

const RATINGS = [
  {
    name: '1 Star',
    count: 80,
  },
  {
    name: '2 Star',
    count: 423,
  },
  {
    name: '3 Star',
    count: 523,
  },
  {
    name: '4 Star',
    count: 2442,
  },
  {
    name: '5 Star',
    count: 5212,
  },
];

// ----------------------------------------------------------------------

type Props = {
  reviewNumber: number;
  ratingNumber: number;
  onOpenForm: VoidFunction;
  sx?: SxProps<Theme>;
};

export function ReviewSummary({ reviewNumber, ratingNumber, onOpenForm, sx }: Props) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 4,
        pr: 3,
        gap: 3,
        borderRadius: 2,
        display: 'flex',
        bgcolor: 'transparent',
        flexDirection: 'column',
        ...sx,
      }}
    >
      <Box gap={2} display="flex" alignItems="center">
        <Typography component="span" variant="h2">
          {ratingNumber}
        </Typography>

        <div>
          <Rating value={ratingNumber} readOnly precision={0.1} sx={{ mb: 0.5 }} />
          <Typography
            component="span"
            variant="body2"
            sx={{ display: 'block', color: 'text.secondary' }}
          >
            {fShortenNumber(reviewNumber)} reviews
          </Typography>
        </div>
      </Box>

      <ReviewProgress ratings={RATINGS} />

      <Button
        size="large"
        fullWidth
        startIcon={<Iconify icon="carbon:edit" width={24} />}
        onClick={onOpenForm}
      >
        Write a Review
      </Button>
    </Paper>
  );
}
