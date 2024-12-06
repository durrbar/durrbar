import type { PaginationProps } from '@mui/material/Pagination';

import { useCallback } from 'react';

import Pagination from '@mui/material/Pagination';

import { useRouter, useSearchParams } from 'src/routes/hooks';

import { addKeysToQuery, removeKeysFromQuery } from 'src/utils/query-string';

type Props = PaginationProps & {
  lastPage?: number;
  currentPage?: number;
  scroll?: boolean;
};
export function PagePagination({ currentPage, lastPage, scroll, ...rest }: Props) {
  const searchParams = useSearchParams();

  const router = useRouter();

  const handleChangePage = useCallback(
    (event: React.ChangeEvent<unknown>, newPage: number) => {
      if (newPage === 1) {
        const newUrl = removeKeysFromQuery({
          params: searchParams.toString(),
          keysToRemove: ['page'],
        });

        router.push(newUrl, { scroll });
      } else {
        const newUrl = addKeysToQuery({
          params: searchParams.toString(),
          key: 'page',
          value: newPage as unknown as string,
        });

        router.push(newUrl, { scroll });
      }
    },
    [router, scroll, searchParams]
  );
  return (
    <Pagination
      count={lastPage}
      page={currentPage}
      showFirstButton
      showLastButton
      onChange={handleChangePage}
      {...rest}
    />
  );
}
