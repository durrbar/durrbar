/* eslint-disable @typescript-eslint/no-shadow */
// @mui
// types
import type { ICommentItem, ICommentPagination } from 'src/types/comment';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Pagination from '@mui/material/Pagination';

//
import PostCommentItem from './comment-item';

// ----------------------------------------------------------------------

type Props = {
  comments: ICommentPagination;
  onChangePage?: (event: React.ChangeEvent<unknown>, newPage: number) => void;
  onCreate: (data: Partial<ICommentItem>, commentId?: string) => void;
  onDelete: (commentId: string) => void;
};

export default function CommentList({ comments, onChangePage, onCreate, onDelete }: Props) {
  const { current_page, last_page } = comments;

  return (
    <>
      <>
        {comments?.data?.map((comment) => {
          const {
            id,
            replies,
            user_id,
            user: { name, photo_url },
            content,
            created_at,
          } = comment;

          const hasReply = !!replies?.length;

          return (
            <Box key={id}>
              <PostCommentItem
                id={id}
                name={name}
                message={content}
                created_at={created_at}
                avatar_url={photo_url}
                user_id={user_id}
                onCreate={onCreate}
                onDelete={onDelete}
              />
              {hasReply &&
                replies.map((reply) => {
                  const {
                    id,
                    user_id,
                    user: { name, photo_url },
                    content,
                    created_at,
                  } = reply;
                  return (
                    <PostCommentItem
                      key={id}
                      id={id}
                      name={name}
                      message={content}
                      created_at={created_at}
                      avatar_url={photo_url}
                      user_id={user_id}
                      tagUser={reply?.tag_user}
                      hasReply
                      onCreate={onCreate}
                      onDelete={onDelete}
                    />
                  );
                })}
            </Box>
          );
        })}
      </>
      <Stack sx={{ my: 5, mx: 'auto' }}>
        {last_page > 1 && (
          <Pagination
            showFirstButton
            showLastButton
            count={last_page}
            page={current_page}
            onChange={onChangePage}
          />
        )}
      </Stack>
    </>
  );
}
