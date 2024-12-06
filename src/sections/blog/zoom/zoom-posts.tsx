import type { IPostItemsPagination } from 'src/types/blog';

import Box from '@mui/material/Box';
import { paginationClasses } from '@mui/material/Pagination';

import { PagePagination } from 'src/sections/_components';

import { ZoomPostItem } from './zoom-post-item';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItemsPagination;
};

export function ZoomPosts({ posts }: Props) {
  const { currentPage, lastPage } = posts.meta;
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
        {posts?.data?.map((post) => <ZoomPostItem key={post.id} post={post} />)}
      </Box>

      {lastPage > 1 && (
        <PagePagination
          lastPage={lastPage}
          currentPage={currentPage}
          color="primary"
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
