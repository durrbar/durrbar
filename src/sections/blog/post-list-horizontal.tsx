import type { IPostItemsPagination } from 'src/types/blog';

import Box from '@mui/material/Box';
import { paginationClasses } from '@mui/material/Pagination';

import { PagePagination } from '../_components';
import { PostItemHorizontal } from './post-item-horizontal';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItemsPagination;
};

export function PostListHorizontal({ posts }: Props) {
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
        {posts?.data?.map((post) => <PostItemHorizontal key={post.id} post={post} />)}
      </Box>

      {posts?.last_page > 1 && (
        <PagePagination
          last_page={posts?.last_page}
          current_page={posts?.current_page}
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
