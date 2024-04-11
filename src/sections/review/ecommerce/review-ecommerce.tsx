import Container from '@mui/material/Container';

import { _reviews } from 'src/_mock/zone';
import { useBoolean } from 'src/hooks/use-boolean';

import ReviewNewForm from '../common/review-new-form';

import ReviewList from './review-list';
import ReviewSummary from './review-summary';
import { IProductReview, IRatingItem } from 'src/types/product';
import ProductReviewNewEditForm from 'src/sections/product/product-review-new-edit-form';
import { useAuthContext } from 'src/auth/hooks';
import { useEffect, useState } from 'react';
import { IReviewItem } from 'src/types/review';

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
