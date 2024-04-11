// @mui
import Pagination, { paginationClasses } from '@mui/material/Pagination';
// types
import { IReviewItem } from 'src/types/review';
//
import ProductReviewItem from './product-review-item';
import { IProductReview } from 'src/types/product';

// ----------------------------------------------------------------------

type Props = {
  reviews: IProductReview[];
};

export default function ProductReviewList({ reviews }: Props) {
  return (
    <>
      {!reviews && 'No review found'}
      {!!reviews && reviews.map((review) => <ProductReviewItem key={review.id} review={review} />)}

      <Pagination
        count={10}
        sx={{
          mx: 'auto',
          [`& .${paginationClasses.ul}`]: {
            my: 5,
            mx: 'auto',
            justifyContent: 'center',
          },
        }}
      />
    </>
  );
}
