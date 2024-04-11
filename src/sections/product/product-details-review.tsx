import sumBy from 'lodash/sumBy';
// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
// utils
import { fShortenNumber } from 'src/utils/format-number';
// hooks
import { useBoolean } from 'src/hooks/use-boolean';
// components
import Iconify from 'src/components/iconify';
// types
import { IReviewItem } from 'src/types/review';
//
import ProductReviewList from './product-review-list';
import ProductReviewNewEditForm from './product-review-new-edit-form';
import { useAuthContext } from 'src/auth/hooks';
import { useEffect, useState } from 'react';
import { IProductReview } from 'src/types/product';

// ----------------------------------------------------------------------

type Props = {
  totalRatings: number;
  totalReviews: number;
  ratings: {
    name: string;
    starCount: number;
    reviewCount: number;
  }[];
  reviews: IProductReview[];
  productID: string;
};

export default function ProductDetailsReview({
  totalRatings,
  totalReviews,
  ratings,
  reviews,
  productID,
}: Props) {
  const review = useBoolean();

  const total = sumBy(ratings, (star) => star.starCount);

  const { user } = useAuthContext();

  const [userHasReview, setUserHasReview] = useState<boolean>(false);

  // useEffect(() => {
  //   if (user) {
  //     const userHasReview = reviews.some(review => review.userID === user.id)

  //     if (userHasReview) {
  //       setUserHasReview(true);
  //     }
  //   }
  // }, [reviews, user])

  const renderSummary = (
    <Stack spacing={1} alignItems="center" justifyContent="center">
      <Typography variant="subtitle2">Average rating</Typography>

      <Typography variant="h2">{totalRatings ? totalRatings : 0}/5</Typography>

      <Rating readOnly value={totalRatings ? totalRatings : 0} precision={0.1} />

      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
        ({totalReviews ? fShortenNumber(totalReviews) : 0} reviews)
      </Typography>
    </Stack>
  );

  const renderProgress = (
    <Stack
      spacing={1.5}
      sx={{
        py: 5,
        px: { xs: 3, md: 5 },
        borderLeft: (theme) => ({
          md: `dashed 1px ${theme.palette.divider}`,
        }),
        borderRight: (theme) => ({
          md: `dashed 1px ${theme.palette.divider}`,
        }),
      }}
    >
      {!!ratings &&
        ratings
          .slice(0)
          .reverse()
          .map((rating) => (
            <Stack key={rating.name} direction="row" alignItems="center">
              <Typography variant="subtitle2" component="span" sx={{ width: 42 }}>
                {rating.name}
              </Typography>

              <LinearProgress
                color="inherit"
                variant="determinate"
                value={(rating.starCount / total) * 100}
                sx={{
                  mx: 2,
                  flexGrow: 1,
                }}
              />

              <Typography
                variant="body2"
                component="span"
                sx={{
                  minWidth: 48,
                  color: 'text.secondary',
                }}
              >
                {fShortenNumber(rating.reviewCount)}
              </Typography>
            </Stack>
          ))}
    </Stack>
  );

  const renderReviewButton = (
    <Stack alignItems="center" justifyContent="center">
      <Button
        size="large"
        variant="soft"
        color="inherit"
        onClick={review.onTrue}
        startIcon={<Iconify icon="solar:pen-bold" />}
      >
        Write your review
      </Button>
    </Stack>
  );

  return (
    <>
      <Box
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          md: 'repeat(3, 1fr)',
        }}
        sx={{
          py: { xs: 5, md: 0 },
        }}
      >
        {renderSummary}

        {renderProgress}

        {!userHasReview ? renderReviewButton : ''}
      </Box>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <ProductReviewList reviews={reviews} />

      <ProductReviewNewEditForm
        productID={productID}
        open={review.value}
        onClose={review.onFalse}
      />
    </>
  );
}
