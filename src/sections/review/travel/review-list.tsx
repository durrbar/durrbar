import type { IReviewItem } from 'src/types/review';

import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { ReviewItem } from './review-item';

// ----------------------------------------------------------------------

type Props = {
  reviews: IReviewItem[];
};

export function ReviewList({ reviews }: Props) {
  return (
    <>
      {reviews.map((review) => {
        const {
          id,
          rating,
          helpful,
          message,
          createdAt,
          replyComments,
          user: { avatarUrl, name },
        } = review;

        const hasReply = !!replyComments && !!replyComments.length;

        return (
          <Box key={id}>
            <ReviewItem
              name={name}
              avatarUrl={avatarUrl}
              createdAt={createdAt}
              message={message}
              rating={rating}
              helpful={helpful}
            />

            {hasReply &&
              replyComments.map((reply) =>
              (
                <ReviewItem
                  key={reply.id}
                  tagUser={reply.tagUser}
                  createdAt={reply.createdAt}
                  message={reply.message}
                  name={reply.user.name}
                  avatarUrl={reply.user.avatarUrl}
                  hasReply
                />
              )
              )}
          </Box>
        );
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
