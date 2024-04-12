// @mui
import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';
// types
import { IPostItem, IPostItemsPagination } from 'src/types/blog';
//
import { PostItemSkeleton } from './post-skeleton';
import PostItemHorizontal from './post-item-horizontal';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItemsPagination;
  loading?: boolean;
  onChangePage?: (event: React.ChangeEvent<unknown>, newPage: number) => void;
};

export default function PostListHorizontal({ posts, loading, onChangePage }: Props) {
  const renderSkeleton = (
    <>
      {[...Array(16)].map((_, index) => (
        <PostItemSkeleton key={index} variant="horizontal" />
      ))}
    </>
  );

  const renderList = (
    <>{posts?.data?.map((post) => <PostItemHorizontal key={post.id} post={post} />)}</>
  );

  return (
    <>
      <Box
        gap={3}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          md: 'repeat(2, 1fr)',
        }}
      >
        {loading ? renderSkeleton : renderList}
      </Box>

      {!loading && posts?.last_page > 1 && (
        <Pagination
          showFirstButton
          showLastButton
          count={posts?.last_page}
          page={posts?.current_page}
          onChange={onChangePage}
          sx={{
            mt: 8,
            [`& .${paginationClasses.ul}`]: {
              justifyContent: 'center',
            },
          }}
        />
      )}
    </>
  );
}
