// @mui
import Box from '@mui/material/Box';
import Pagination from '@mui/material/Pagination';
// types
import { IPostCommentPagination } from 'src/types/blog';
//
import PostCommentItem from './comment-item';
import { Stack } from '@mui/material';

// ----------------------------------------------------------------------

type Props = {
  comments: IPostCommentPagination;
  onChangePage?: (event: React.ChangeEvent<unknown>, newPage: number) => void;
};

export default function CommentList({ comments, onChangePage }: Props) {
  // const { current_page, last_page } = comments;

  return (
    <>
      <>
        {comments?.data?.map((comment) => {
          const { id, children, user, content, created_at } = comment;

          const hasReply = !!children?.length;

          return (
            <Box key={id}>
              <PostCommentItem
                name={user?.name}
                message={content}
                postedAt={created_at}
                avatarUrl={user?.photo_url}
              />
              {hasReply &&
                children.map((reply) => {
                  return (
                    <PostCommentItem
                      key={reply.id}
                      name={user?.name || ''}
                      message={reply.content}
                      postedAt={reply.created_at}
                      avatarUrl={user?.photo_url || ''}
                      tagUser={reply.tag_user}
                      hasReply
                    />
                  );
                })}
            </Box>
          );
        })}
      </>
      <Stack sx={{ my: 5, mx: 'auto' }}>
        {comments?.last_page > 1 && (
          <Pagination
            count={comments?.last_page}
            page={comments?.current_page}
            onChange={onChangePage}
          />
        )}
      </Stack>
    </>
  );
}
