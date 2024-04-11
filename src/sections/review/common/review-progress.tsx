import RadioGroup from '@mui/material/RadioGroup';
import Stack, { StackProps } from '@mui/material/Stack';

import ReviewProgressItem from './review-progress-item';
import { IRatingItem } from 'src/types/product';
import { forwardRef } from 'react';

// ----------------------------------------------------------------------

interface ReviewProgressProps extends StackProps {
  ratings: IRatingItem[];
}

// ----------------------------------------------------------------------

const ReviewProgress = forwardRef<HTMLDivElement, ReviewProgressProps>(
  ({ ratings, ...other }, ref) => {
    const totals = ratings
      .map((rating) => rating.starCount)
      .reduce((accumulator: number, curr: number) => accumulator + curr);

    return (
      <RadioGroup>
        <Stack spacing={2} {...other}>
          {ratings.reverse().map((rating, index) => (
            <ReviewProgressItem
              key={rating.name}
              index={index}
              totals={totals}
              rating={{
                value: rating.name,
                number: rating.starCount,
              }}
            />
          ))}
        </Stack>
      </RadioGroup>
    );
  }
);

export default ReviewProgress;
