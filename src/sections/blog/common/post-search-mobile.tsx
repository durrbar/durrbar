import Box from '@mui/material/Box';

import { useResponsive } from 'src/hooks/use-responsive';

import { PostSearch } from './post-search';

// ----------------------------------------------------------------------

export function PostSearchMobile() {
  const mdDown = useResponsive('down', 'md');

  return (
    <>
      {mdDown && (
        <Box sx={{ px: 2, pb: 3 }}>
          <PostSearch />
        </Box>
      )}
    </>
  );
}
