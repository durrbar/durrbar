import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';

import { paths } from 'src/routes/paths';

import { useDebounce } from 'src/hooks/use-debounce';
import { useResponsive } from 'src/hooks/use-responsive';

import { useSearchPosts } from 'src/api/blog';

import PostSearch from './post-search';

// ----------------------------------------------------------------------

export default function PostSearchMobile() {
  const mdDown = useResponsive('down', 'md');

  const [searchQuery, setSearchQuery] = useState('');

  const debouncedQuery = useDebounce(searchQuery);

  const { searchResults, searchLoading } = useSearchPosts(debouncedQuery);

  const handleSearch = useCallback((inputValue: string) => {
    setSearchQuery(inputValue);
  }, []);

  return (
    <>
      {mdDown && (
        <Box sx={{ px: 2, pb: 3 }}>
          <PostSearch
            query={debouncedQuery}
            results={searchResults}
            onSearch={handleSearch}
            loading={searchLoading}
            hrefItem={(slug: string) => paths.post.details(slug)}
          />
        </Box>
      )}
    </>
  );
}
