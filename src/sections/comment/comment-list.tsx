import type { ICommentItem, ICommentPagination } from 'src/types/comment';

import { useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import { useParams } from 'src/routes/hooks';

import { endpoints } from 'src/utils/axios-old';

import { createComment, deleteComment } from 'src/actions/comment';

import { CommentItem } from './comment-item';
import { PagePagination } from '../_components';

// ----------------------------------------------------------------------

type Props = {
  comments: ICommentPagination;
};

export function CommentList({ comments }: Props) {
  const params = useParams();

  const { id } = params;

  const URL = endpoints.post.details.concat('/', `${id}`);

  const CURL = URL.concat('/comments');

  const { current_page, last_page } = comments;

  const handleCreateComment = useCallback(
    (data: Partial<ICommentItem>, commentId?: string) => {
      const url = commentId ? `${CURL}/${commentId}/replies` : CURL;
      createComment(url, CURL, data);
    },
    [CURL]
  );

  const handleDeleteComment = useCallback(
    (commentId: string) => {
      const url = `/api/v1/comments/${commentId}`;
      deleteComment(url, CURL);
    },
    [CURL]
  );

  return (
    <>
      <>
        {comments?.data?.map((comment) => {
          const hasReply = !!comment?.replies?.length;

          return (
            <Box key={comment?.id}>
              <CommentItem
                id={comment?.id}
                name={comment?.user?.name}
                message={comment?.content}
                created_at={comment?.created_at}
                avatar_url={comment?.user?.photo_url}
                user_id={comment?.user_id}
                onCreate={handleCreateComment}
                onDelete={handleDeleteComment}
              />
              {hasReply &&
                comment?.replies.map((reply) => (
                  <CommentItem
                    key={reply.id}
                    id={reply?.id}
                    name={reply?.user?.name}
                    message={reply?.content}
                    created_at={reply?.created_at}
                    avatar_url={reply?.user?.photo_url}
                    user_id={reply?.user_id}
                    onCreate={handleCreateComment}
                    onDelete={handleDeleteComment}
                    tagUser={reply?.tag_user}
                    hasReply
                  />
                ))}
            </Box>
          );
        })}
      </>
      <Stack sx={{ my: 5, mx: 'auto' }}>
        {last_page > 1 && (
          <PagePagination last_page={last_page} current_page={current_page} scroll={false} />
        )}
      </Stack>
    </>
  );
}
