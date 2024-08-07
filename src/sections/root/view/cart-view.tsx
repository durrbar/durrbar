'use client';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { varAlpha } from 'src/theme/styles';
import { customShadows } from 'src/theme/core';

import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';

import { useCheckoutContext } from 'src/sections/root/checkout/context';

import CartList from '../cart/cart-list';
import CartSummary from '../cart/cart-summary';

// ----------------------------------------------------------------------

export default function CartView() {
  const theme = useTheme();

  const checkout = useCheckoutContext();

  const empty = !checkout?.items?.length;
  return (
    <Container
      sx={{
        overflow: 'hidden',
        pt: 5,
        pb: { xs: 5, md: 10 },
      }}
    >
      <Typography variant="h3" sx={{ mb: 5 }}>
        Shopping Cart
      </Typography>

      <Grid container spacing={{ xs: 5, md: 8 }}>
        <Grid xs={12} md={8}>
          {empty ? (
            <Stack
              sx={{
                p: 5,
                borderRadius: 2,
                border: () => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
                boxShadow: customShadows(theme.palette.mode).z1,
              }}
            >
              <EmptyContent
                title="Cart is Empty!"
                description="Look like you have no items in your shopping cart."
                imgUrl="/assets/icons/empty/ic_cart.svg"
                sx={{ pt: 5, pb: 10 }}
              />
            </Stack>
          ) : (
            <CartList
              products={checkout.items}
              onDelete={checkout.onDeleteCart}
              onIncreaseQuantity={checkout.onIncreaseQuantity}
              onDecreaseQuantity={checkout.onDecreaseQuantity}
            />
          )}
        </Grid>

        <Grid xs={12} md={4}>
          <CartSummary
            tax={7}
            total={checkout.total}
            subtotal={checkout.subTotal}
            discount={checkout.discount}
            empty={!checkout?.items?.length}
            shippingCharge={checkout.shippingCharge}
            onApplyDiscount={checkout.onApplyDiscount}
          />
        </Grid>
      </Grid>

      <Button
        component={RouterLink}
        href={paths.eCommerce.product.root}
        color="inherit"
        startIcon={<Iconify icon="carbon:chevron-left" />}
        sx={{ mt: 3 }}
      >
        Continue Shopping
      </Button>
    </Container>
  );
}
