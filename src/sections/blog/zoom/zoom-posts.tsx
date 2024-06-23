import type { IPostItemsPagination } from 'src/types/blog';

import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import ZoomPostItem from './zoom-post-item';
import ZoomPostSkeleton from './zoom-post-skeleton';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItemsPagination;
  loading?: boolean;
  onChangePage?: (event: React.ChangeEvent<unknown>, newPage: number) => void;
};

export default function ZoomPosts({ posts, loading, onChangePage }: Props) {
  const { current_page, last_page } = posts;
  return (
    <>
      <Box
        sx={{
          columnGap: 4,
          display: 'grid',
          rowGap: { xs: 4, md: 5 },
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
          },
          mb: 10,
        }}
      >
        {!loading && posts
          ? posts?.data?.map((post) => <ZoomPostItem key={post.id} post={post} />)
          : [...Array(6)].map((_, index) => <ZoomPostSkeleton key={index} />)}
      </Box>

      {!loading && last_page > 1 && (
        <Pagination
          count={last_page}
          page={current_page}
          color="primary"
          showFirstButton
          showLastButton
          onChange={onChangePage}
          sx={{
            mb: 10,
            [`& .${paginationClasses.ul}`]: {
              justifyContent: 'center',
            },
          }}
        />
      )}
    </>
  );
}
