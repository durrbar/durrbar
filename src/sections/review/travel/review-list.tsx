import type { IReviewItem, IReviewReplyComment } from 'src/types/review';

import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { ReviewItem } from './review-item';
import { ReviewReply } from './review-reply';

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
          comment,
          createdAt,
          replyComments,
          user: { avatarUrl, family_name, given_name },
        } = review;

        const name = `${given_name} ${family_name}`;

        const hasReply = !!replyComments && !!replyComments.items.length;

        return (
          <Box key={id}>
            <ReviewItem
              name={name}
              avatarUrl={avatarUrl}
              createdAt={createdAt}
              comment={comment}
              rating={rating}
              helpful={helpful}
            />

            {hasReply &&
              replyComments.items.map((reply: IReviewReplyComment) => (
                <ReviewReply reply={reply} key={reply.id} />
              ))}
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
