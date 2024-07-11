import type { StackProps } from '@mui/material/Stack';
import type { IProductItem } from 'src/types/product';

import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { Label } from 'src/components/label';
import { Image } from 'src/components/image';
import { Iconify } from 'src/components/iconify';
import { TextMaxLine } from 'src/components/text-max-line';

import { useCheckoutContext } from 'src/sections/root/checkout/context';

import { ProductPrice } from '../../common/product-price';
import { ProductRating } from '../../common/product-rating';

// ----------------------------------------------------------------------

interface Props extends StackProps {
  product: IProductItem;
}

export function EcommerceProductViewGridItem({ product, sx, ...other }: Props) {
  const { onAddToCart } = useCheckoutContext();
  const {
    id,
    name,
    coverUrl,
    price,
    colors,
    available,
    sizes,
    priceSale,
    saleLabel,
    newLabel,
    category,
    totalRatings,
    totalSold,
  } = product;

  const linkTo = paths.eCommerce.product.details(id);

  const handleAddCart = async () => {
    const newProduct = {
      id,
      name,
      coverUrl,
      available,
      price,
      colors: [colors[0]],
      size: sizes[0],
      quantity: 1,
      subTotal: price * 1,
    };
    try {
      onAddToCart(newProduct);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <Stack
      sx={{
        position: 'relative',
        '&:hover .add-to-cart': {
          opacity: 1,
        },
        ...sx,
      }}
      {...other}
    >
      {newLabel?.enabled && (
        <Label color="info" sx={{ position: 'absolute', m: 1, top: 0, right: 0, zIndex: 9 }}>
          {newLabel.content}
        </Label>
      )}

      {saleLabel?.enabled && (
        <Label color="error" sx={{ position: 'absolute', m: 1, top: 0, right: 0, zIndex: 9 }}>
          {saleLabel.content}
        </Label>
      )}

      <Box sx={{ position: 'relative', mb: 2 }}>
        {!!available && (
          <Fab
            onClick={handleAddCart}
            className="add-to-cart"
            color="primary"
            size="small"
            sx={{
              right: 8,
              zIndex: 9,
              bottom: 8,
              opacity: 0,
              position: 'absolute',
              transition: (theme) =>
                theme.transitions.create('opacity', {
                  easing: theme.transitions.easing.easeIn,
                  duration: theme.transitions.duration.shortest,
                }),
            }}
          >
            <Iconify icon="carbon:shopping-cart-plus" />
          </Fab>
        )}
        <Tooltip title={!available && 'Out of stock'} placement="bottom-end">
          <Image
            src={coverUrl}
            alt={coverUrl}
            sx={{
              flexShrink: 0,
              borderRadius: 1.5,
              bgcolor: 'background.neutral',
              ...(!available && {
                opacity: 0.48,
                filter: 'grayscale(1)',
              }),
            }}
          />
        </Tooltip>
      </Box>

      <Stack spacing={0.5}>
        <TextMaxLine variant="caption" line={1} sx={{ color: 'text.disabled' }}>
          {category}
        </TextMaxLine>

        <Link component={RouterLink} href={linkTo} color="inherit">
          <TextMaxLine variant="body2" line={1} sx={{ fontWeight: 'fontWeightMedium' }}>
            {name}
          </TextMaxLine>
        </Link>

        <ProductPrice price={price} priceSale={priceSale} />

        <ProductRating ratingNumber={totalRatings} label={`${totalSold} sold`} />
      </Stack>
    </Stack>
  );
}
