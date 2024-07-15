'use client';

// types
// import type { IPostFilters, IPostFilterValue } from 'src/types/blog';

import type { IPostItemsPagination } from 'src/types/blog';

import { useState, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';
import { useRouter, useSearchParams } from 'src/routes/hooks';

import { addKeysToQuery, removeKeysFromQuery } from 'src/utils/query-string';

import { POST_SORT_OPTIONS } from 'src/constants/_blog';
import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { PostSort } from '../post-sort';
import { PostSearch } from '../common/post-search';
import { PostListHorizontal } from '../post-list-horizontal';

// ----------------------------------------------------------------------

// const defaultFilters: IPostFilters = {
//   'filter[publish]': '',
// };

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItemsPagination;
};

export function PostListView({ posts }: Props) {
  const [sortBy, setSortBy] = useState({ value: 'created_at', label: 'Latest' });

  const [filterBy, setFilterBy] = useState({ publish: 'all' });

  // const [filters, setFilters] = useState(defaultFilters);

  const router = useRouter();

  const searchParams = useSearchParams();

  const handleSortBy = useCallback(
    (newValue: string, label: string) => {
      if (label === 'Latest') {
        const newUrl = removeKeysFromQuery({
          params: searchParams.toString(),
          keysToRemove: ['sort'],
        });

        router.push(newUrl, { scroll: false });
      } else {
        const newUrl = addKeysToQuery({
          params: searchParams.toString(),
          key: 'sort',
          value: newValue,
        });

        router.push(newUrl, { scroll: false });
      }

      setSortBy({ value: newValue, label });
    },
    [router, searchParams]
  );

  // const handleFilters = useCallback(
  //   (name: string, value: IPostFilterValue) => {
  //     setFilters((prevState) => ({
  //       ...prevState,
  //       [name]: value,
  //     }));

  //     const newUrl = addKeysToQuery({
  //       params: searchParams.toString(),
  //       key: name,
  //       value,
  //     });

  //     router.push(newUrl, { scroll: false });
  //   },
  //   [router, searchParams]
  // );

  const handleFilterPublish = useCallback(
    (event: React.SyntheticEvent, newValue: string) => {
      if (newValue === 'all') {
        const newUrl = removeKeysFromQuery({
          params: searchParams.toString(),
          keysToRemove: ['filter[publish]'],
        });

        router.push(newUrl, { scroll: false });
      } else {
        const newUrl = addKeysToQuery({
          params: searchParams.toString(),
          key: 'filter[publish]',
          value: newValue,
        });

        router.push(newUrl, { scroll: false });
      }

      setFilterBy({ publish: newValue });
    },
    [router, searchParams]
  );

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="List"
        links={[
          {
            name: 'Dashboard',
            href: paths.dashboard.root,
          },
          {
            name: 'Blog',
            href: paths.dashboard.post.root,
          },
          {
            name: 'List',
          },
        ]}
        action={
          <Button
            component={RouterLink}
            href={paths.dashboard.post.new}
            variant="contained"
            startIcon={<Iconify icon="mingcute:add-line" />}
          >
            New Post
          </Button>
        }
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />

      <Stack
        spacing={3}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-end', sm: 'center' }}
        direction={{ xs: 'column', sm: 'row' }}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      >
        <Stack sx={{ width: { xs: 1, sm: 260 } }}>
          <PostSearch />
        </Stack>

        <PostSort sort={sortBy} onSort={handleSortBy} sortOptions={POST_SORT_OPTIONS} />
      </Stack>

      <Tabs
        value={filterBy.publish}
        onChange={handleFilterPublish}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      >
        {['all', 'published', 'draft'].map((tab) => (
          <Tab key={tab} value={tab} label={tab} sx={{ textTransform: 'capitalize' }} />
        ))}
      </Tabs>

      <PostListHorizontal posts={posts} />
    </DashboardContent>
  );
}
