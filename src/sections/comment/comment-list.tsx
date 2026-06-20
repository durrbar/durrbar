import type { ICommentItem, ICommentPagination } from 'src/types/comment';

import { useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import { endpoints } from 'src/utils/axios-old';

import { createComment, deleteComment } from 'src/actions/comment';

import { CommentItem } from './comment-item';
import { PagePagination } from '../_components';

// ----------------------------------------------------------------------

type Props = {
  comments: ICommentPagination;
  type: string;
  id: string;
};

export function CommentList({ comments, type, id }: Props) {
  const commentEndpoint = endpoints.comment(type, id);

  const { currentPage = 1, lastPage = 1 } = comments?.meta || {};

  const handleCreateComment = useCallback(
    (data: Partial<ICommentItem>, commentId?: string) => {
      createComment(commentEndpoint, commentEndpoint, commentId ? { ...data, parentId: commentId } : data);
    },
    [commentEndpoint]
  );

  const handleDeleteComment = useCallback(
    (commentId: string) => {
      const url = `${commentEndpoint}/${commentId}`;
      deleteComment(url, commentEndpoint);
    },
    [commentEndpoint]
  );

  return (
    <>
      <>
        {comments?.data?.map((comment) => (
          <Box key={comment?.id}>
            <CommentItem
              id={comment?.id}
              name={comment?.author?.name}
              message={comment?.content}
              createdAt={comment?.createdAt}
              avatarUrl={comment?.author?.avatarUrl}
              userId={comment?.authorId}
              onCreate={handleCreateComment}
              onDelete={handleDeleteComment}
            />
            {!!comment?.comments?.length &&
              comment?.comments.map((reply) => (
                <CommentItem
                  key={reply.id}
                  id={reply?.id}
                  name={reply?.author?.name}
                  message={reply?.content}
                  createdAt={reply?.createdAt}
                  avatarUrl={reply?.author?.avatarUrl}
                  userId={reply?.authorId}
                  onCreate={handleCreateComment}
                  onDelete={handleDeleteComment}
                  tagUser={reply?.tagUser}
                  hasReply
                />
              ))}
          </Box>
        ))}
      </>
      <Stack sx={{ my: 5, mx: 'auto' }}>
        {lastPage > 1 && (
          <PagePagination lastPage={lastPage} currentPage={currentPage} scroll={false} />
        )}
      </Stack>
    </>
  );
}
