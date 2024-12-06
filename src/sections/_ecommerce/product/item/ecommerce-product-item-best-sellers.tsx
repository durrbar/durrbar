import type { StackProps } from '@mui/material/Stack';
import type { IProductItem } from 'src/types/product';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { Image } from 'src/components/image';

import { ProductPrice } from '../../components/product-price';
import { ProductRating } from '../../components/product-rating';

// ----------------------------------------------------------------------

interface Props extends StackProps {
  product: IProductItem;
}

export function EcommerceProductItemBestSellers({ product, ...other }: Props) {
  return (
    <Link
      component={RouterLink}
      href={paths.eCommerce.product.details(product?.id)}
      color="inherit"
      underline="none"
    >
      <Stack
        spacing={2}
        direction="row"
        sx={{
          transition: (theme) =>
            theme.transitions.create('opacity', {
              easing: theme.transitions.easing.easeIn,
              duration: theme.transitions.duration.shortest,
            }),
          '&:hover': { opacity: 0.72 },
        }}
        {...other}
      >
        <Image
          src={product.coverUrl}
          alt={product.coverUrl}
          sx={{
            width: 80,
            height: 80,
            flexShrink: 0,
            borderRadius: 1.5,
            bgcolor: 'background.neutral',
          }}
        />

        <Stack spacing={0.5}>
          <Link
            component={RouterLink}
            href={paths.eCommerce.product.details(product.id)}
            color="inherit"
            variant="body2"
            noWrap
            sx={{ fontWeight: 'fontWeightMedium' }}
          >
            {product.name}
          </Link>

          <ProductRating ratingNumber={product.totalRatings} label={`${product.totalSold} sold`} />

          <ProductPrice price={product.price} priceSale={product.priceSale} />
        </Stack>
      </Stack>
    </Link>
  );
}
