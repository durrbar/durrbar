import type { PaginationProps } from '@mui/material/Pagination';

import { useCallback } from 'react';

import Pagination from '@mui/material/Pagination';

import { useRouter, useSearchParams } from 'src/routes/hooks';

import { formUrlQuery, removeKeysFromQuery } from 'src/utils/query-string';

type Props = PaginationProps & {
  last_page?: number;
  current_page?: number;
  scroll?: boolean;
};
export function PagePagination({ current_page, last_page, scroll, ...rest }: Props) {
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
        const newUrl = formUrlQuery({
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
      count={last_page}
      page={current_page}
      showFirstButton
      showLastButton
      onChange={handleChangePage}
      {...rest}
    />
  );
}
