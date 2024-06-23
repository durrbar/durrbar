import type { IReviewReplyComment } from 'src/types/review';

import ReviewItem from './review-item';

export default function ReviewReply({ reply }: { reply: IReviewReplyComment }) {
  const {
    id,
    tagUser,
    createdAt,
    comment,
    user: { family_name, given_name, avatarUrl },
  } = reply;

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
}
