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

  const URL = endpoints.post.details(id as string);

  const CURL = URL.concat('/comments');

  const { currentPage, lastPage } = comments.meta;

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
                createdAt={comment?.createdAt}
                avatarUrl={comment?.user?.avatarUrl}
                userId={comment?.userId}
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
                    createdAt={reply?.createdAt}
                    avatarUrl={reply?.user?.avatarUrl}
                    userId={reply?.userId}
                    onCreate={handleCreateComment}
                    onDelete={handleDeleteComment}
                    tagUser={reply?.tagUser}
                    hasReply
                  />
                ))}
            </Box>
          );
        })}
      </>
      <Stack sx={{ my: 5, mx: 'auto' }}>
        {lastPage > 1 && (
          <PagePagination lastPage={lastPage} currentPage={currentPage} scroll={false} />
        )}
      </Stack>
    </>
  );
}
