import type { IProductItemCompareProps } from 'src/types/zone/product';

import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';

import CompareItem from './compare-item';

// ----------------------------------------------------------------------

type Props = {
  products: IProductItemCompareProps[];
};

export default function CompareList({ products }: Props) {
  return (
    <Stack
      direction="row"
      spacing={{ xs: 1, md: 3 }}
      divider={<Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />}
    >
      {products.map((product) => (
        <CompareItem key={product.id} product={product} />
      ))}
    </Stack>
  );
}
