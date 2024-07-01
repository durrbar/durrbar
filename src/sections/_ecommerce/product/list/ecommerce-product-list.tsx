import type { IProductItem } from 'src/types/product';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { EcommerceProductViewListItem, EcommerceProductViewGridItem } from '../item';

// ----------------------------------------------------------------------

type Props = {
  products: IProductItem[];
  viewMode: string;
};

export function EcommerceProductList({ viewMode, products }: Props) {
  return (
    <>
      {viewMode === 'grid' ? (
        <Box
          rowGap={4}
          columnGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(2, 1fr)',
            sm: 'repeat(3, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
        >
          {products.map((product, index) => (
            <EcommerceProductViewGridItem key={product.id} product={product} />
          ))}
        </Box>
      ) : (
        <Stack spacing={4}>
          {products.map((product, index) => (
            <EcommerceProductViewListItem key={product.id} product={product} />
          ))}
        </Stack>
      )}

      <Pagination
        count={10}
        color="primary"
        sx={{
          mt: 10,
          mb: 5,
          [`& .${paginationClasses.ul}`]: {
            justifyContent: 'center',
          },
        }}
      />
    </>
  );
}
