'use client';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';

import { useCheckoutContext } from 'src/sections/root/checkout/context';
import EcommerceOrderCompletedSummary from '../order-completed/ecommerce-order-completed-summary';
import EcommerceOrderList from '../order-completed/ecommerce-order-list';

import { varBounce, MotionContainer } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function EcommerceOrderCompletedView() {
  const checkout = useCheckoutContext();
  return (
    <Container
      component={MotionContainer}
      sx={{
        // textAlign: 'center',
        py: { xs: 5, md: 8 },
      }}
    >
      <Stack
        spacing={4}
        justifyContent={'space-between'}
        direction={'row'}
        sx={{ mx: { md: 10 }, py: { md: 2 } }}
      >
        <m.div variants={varBounce().in}>
          <Box sx={{ fontSize: 128, m: -5 }}>🎉</Box>
        </m.div>

        <Stack spacing={1} sx={{ my: 5 }}>
          <Typography variant="h3">Your order is complete!</Typography>

          <Typography sx={{ color: 'text.secondary' }}>
            You will be receiving a confirmation email with order details.
          </Typography>
        </Stack>
      </Stack>
      <Grid container spacing={{ xs: 5, md: 8 }}>
        <Grid xs={12} md={8}>
          <EcommerceOrderList products={checkout.items} />
        </Grid>

        <Grid xs={12} md={4}>
          <Stack spacing={5}>
            <EcommerceOrderCompletedSummary />

            <Stack
              spacing={2.5}
              direction={{ xs: 'column', md: 'row' }}
              justifyContent="space-between"
            >
              <Button
                fullWidth
                size="large"
                color="inherit"
                variant="outlined"
                onClick={() => {
                  checkout.onGotoStep(0);
                }}
                startIcon={<Iconify icon="carbon:chevron-left" />}
              >
                Home
              </Button>

              <Button
                fullWidth
                size="large"
                color="inherit"
                variant="contained"
                onClick={() => {}}
                startIcon={<Iconify icon="carbon:package" />}
              >
                Invoice
              </Button>
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
