import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { IReviewItem, IReviewReplyComment } from 'src/types/review';

import ReviewItem from './review-item';

// ----------------------------------------------------------------------

type Props = {
  reviews: IReviewItem[];
};

export default function ReviewList({ reviews }: Props) {
  return (
    <>
      {reviews.map((review) => {
        const { id, rating, helpful, comment, createdAt, replyComments,
           user: { avatarUrl, family_name, given_name } } = review;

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
              replyComments.items.map((reply: IReviewReplyComment) => {

                const { id, tagUser, createdAt, comment,
                   user : { family_name, given_name, avatarUrl } } = reply;

                const name = `${given_name} ${family_name}`;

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
