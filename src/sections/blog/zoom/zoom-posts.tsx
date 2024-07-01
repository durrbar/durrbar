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
        {posts?.data?.map((post) => <ZoomPostItem key={post.id} post={post} />)}
      </Box>

      {last_page > 1 && (
        <PagePagination
          last_page={last_page}
          current_page={current_page}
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
