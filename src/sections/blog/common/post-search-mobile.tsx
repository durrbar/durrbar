import { useCallback, useState } from 'react';

import Box from '@mui/material/Box';

import { useResponsive } from 'src/hooks/use-responsive';
import { useDebounce } from 'src/hooks/use-debounce';
import { useSearchPosts } from 'src/api/blog';

import { paths } from 'src/routes/paths';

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
