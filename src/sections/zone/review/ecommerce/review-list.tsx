import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { IProductReview, IReviewItemProp } from 'src/types/zone/review';

import ReviewItem from './review-item';
import { IReviewItem } from 'src/types/review';

// ----------------------------------------------------------------------

type Props = {
  reviews: IReviewItem[];
};

export default function ReviewList({ reviews }: Props) {
  return (
    <>
      {reviews.map((review) => {

        const { id, rating, helpful, comment, createdAt, replyComments, userID, isPurchased,
          user: { avatarS3Url, family_name, given_name } } = review;

        const name = `${given_name} ${family_name}`;

        const hasReply = !!replyComments && !!replyComments.items.length;

        return (
          <Box key={id}>
            <ReviewItem
              name={name}
              avatarUrl={avatarS3Url}
              createdAt={createdAt}
              comment={comment}
              rating={rating}
              helpful={helpful}
              userID={userID}
              isPurchased={isPurchased}
            />
            {hasReply &&
              replyComments.items.map((reply) => {
                console.log('reply', reply)

                const { id, tagUser, createdAt, comment,
                  user: { family_name, given_name, avatarS3Url } } = reply;

                const name = `${given_name} ${family_name}`;

                const avatarUrl = (review.user.avatarUrl === reply.user.avatarUrl) ? review.user.avatarS3Url : avatarS3Url;

                return (
                  <ReviewItem
                    key={id}
                    tagUser={tagUser}
                    createdAt={createdAt}
                    comment={comment}
                    name={name}
                    avatarUrl={avatarUrl}
                    hasReply
                  />
                );
              })}
          </Box>
        )
      })}

      <Pagination
        count={10}
        color="primary"
        sx={{
          mt: 5,
          mb: 10,
          [`& .${paginationClasses.ul}`]: {
            justifyContent: 'center',
          },
        }}
      />
    </>
  );
}
