import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import RadioGroup from '@mui/material/RadioGroup';
import Typography from '@mui/material/Typography';

import { fShortenNumber } from 'src/utils/format-number';

import { Iconify } from 'src/components/iconify';

import { ReviewProgress } from '../common/review-progress';

// ----------------------------------------------------------------------

type Props = {
  reviewNumber: number;
  ratingNumber: number;
  onOpenForm: VoidFunction;
};

const RATINGS = [
  {
    name: '1 Star',
    starCount: 80,
    reviewCount: 0,
  },
  {
    name: '2 Star',
    starCount: 423,
    reviewCount: 0,
  },
  {
    name: '3 Star',
    starCount: 523,
    reviewCount: 0,
  },
  {
    name: '4 Star',
    starCount: 2442,
    reviewCount: 0,
  },
  {
    name: '5 Star',
    starCount: 5212,
    reviewCount: 0,
  },
];

export function ReviewSummary({ reviewNumber, ratingNumber, onOpenForm }: Props) {
  return (
    <Paper variant="outlined" sx={{ p: 4, pr: 3, borderRadius: 2 }}>
      <Stack spacing={3}>
        <Stack spacing={3} direction="row" alignItems="center">
          <Typography variant="h1"> {ratingNumber}</Typography>

          <Stack spacing={0.5}>
            <Rating value={ratingNumber} readOnly precision={0.1} />
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {fShortenNumber(reviewNumber)} reviews
            </Typography>
          </Stack>
        </Stack>

        <RadioGroup>
          <ReviewProgress ratings={RATINGS} />
        </RadioGroup>

        <Button
          size="large"
          fullWidth
          startIcon={<Iconify icon="carbon:edit" width={24} />}
          onClick={onOpenForm}
        >
          Write a Review
        </Button>
      </Stack>
    </Paper>
  );
}
