import type { IRatingItem, IProductReview } from 'src/types/product';

import { useState } from 'react';

import Container from '@mui/material/Container';

import { useBoolean } from 'src/hooks/use-boolean';

import { ProductReviewNewEditForm } from 'src/sections/product/product-review-new-edit-form';

// import { useAuthContext } from 'src/auth/hooks';

import ReviewList from './review-list';
import ReviewSummary from './review-summary';

// ----------------------------------------------------------------------

type Props = {
  ratingNumber: number;
  reviewNumber: number;
  ratings: IRatingItem[];
  reviews: IProductReview[];
  productID: string;
};

export default function ReviewEcommerce({
  ratingNumber,
  reviewNumber,
  ratings,
  reviews,
  productID,
}: Props) {
  const formOpen = useBoolean();

  // const { user } = useAuthContext();

  const [userHasReview] = useState<boolean>(false);

  // useEffect(() => {
  //   if (user) {
  //     const userHasReview = reviews.some(review => review.userID === user.id)

  //     if (userHasReview) {
  //       setUserHasReview(true);
  //     }
  //   }
  // }, [reviews, user])

  return (
    <>
      <ReviewSummary
        ratingNumber={ratingNumber}
        reviewNumber={reviewNumber}
        ratings={ratings}
        onOpenForm={formOpen.onTrue}
        userHasReview={userHasReview}
      />

      <Container>
        <ReviewList reviews={reviews} />
      </Container>

      <ProductReviewNewEditForm
        open={formOpen.value}
        onClose={formOpen.onFalse}
        productID={productID}
      />
    </>
  );
}
