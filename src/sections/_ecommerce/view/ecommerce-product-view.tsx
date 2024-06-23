'use client';

import type { IRatingItem, IProductItem, IProductReview } from 'src/types/product';

import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import { Box, Button, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useParams } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useGetProduct } from 'src/api/product';

import Iconify from 'src/components/iconify';
import EmptyContent from 'src/components/empty-content';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import { useCheckoutContext } from 'src/sections/root/checkout/context';

import { ProductDetailsSkeleton } from '../common/product-skeleton';
import ReviewEcommerce from '../../review/ecommerce/review-ecommerce';
import EcommerceProductDetailsSummary from '../product/details/ecommerce-product-details-summary';
import EcommerceProductDetailsCarousel from '../product/details/ecommerce-product-details-carousel';
import EcommerceProductDetailsDescription from '../product/details/ecommerce-product-details-description';

// ----------------------------------------------------------------------

const SUMMARY = [
  {
    title: '100% Original',
    description: 'Chocolate bar candy canes ice cream toffee cookie halvah.',
    icon: 'solar:verified-check-bold',
  },
  {
    title: '10 Day Replacement',
    description: 'Marshmallow biscuit donut dragée fruitcake wafer.',
    icon: 'solar:clock-circle-bold',
  },
  {
    title: 'Year Warranty',
    description: 'Cotton candy gingerbread cake I love sugar sweet.',
    icon: 'solar:shield-check-bold',
  },
];

// ----------------------------------------------------------------------

export default function EcommerceProductView() {
  const params = useParams();

  const { id } = params;

  const { product, productLoading, productError } = useGetProduct(`${id}`);

  const checkout = useCheckoutContext();

  const renderSkeleton = (
    <Container
      sx={{
        mt: 5,
        mb: 15,
      }}
    >
      <ProductDetailsSkeleton />
    </Container>
  );

  const renderError = (
    <Container
      sx={{
        my: 15,
      }}
    >
      <EmptyContent
        filled
        title={`${productError?.data?.message}`}
        action={
          <Button
            component={RouterLink}
            href={paths.eCommerce.product.root}
            startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
            sx={{ mt: 3 }}
          >
            Back to List
          </Button>
        }
        sx={{ py: 10 }}
      />
    </Container>
  );

  const renderProduct = product && (
    <>
      <Container sx={{ overflow: 'hidden' }}>
        <CustomBreadcrumbs
          links={[
            {
              name: 'Home',
            },
            {
              name: 'Mobile Phones',
            },
            {
              name: 'Apple iPhone 14',
            },
          ]}
          sx={{ my: 5 }}
        />

        <Grid container spacing={{ xs: 5, md: 8 }}>
          <Grid xs={12} md={6} lg={7}>
            <EcommerceProductDetailsCarousel images={product?.images as string[]} />
          </Grid>

          <Grid xs={12} md={6} lg={5}>
            <EcommerceProductDetailsSummary
              product={product as IProductItem}
              items={checkout.items}
              onAddCart={checkout.onAddToCart}
              onGotoStep={checkout.onGotoStep}
            />
          </Grid>
        </Grid>

        <Box
          gap={5}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
          sx={{ mt: 10 }}
        >
          {SUMMARY.map((item) => (
            <Box key={item.title} sx={{ textAlign: 'center', px: 5 }}>
              <Iconify icon={item.icon} width={32} sx={{ color: 'primary.main' }} />

              <Typography variant="subtitle1" sx={{ mb: 1, mt: 2 }}>
                {item.title}
              </Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {item.description}
              </Typography>
            </Box>
          ))}
        </Box>

        <Grid container columnSpacing={{ md: 8 }}>
          <Grid xs={12} md={6} lg={7}>
            <EcommerceProductDetailsDescription
              description={product?.description as string}
              specifications={[
                { label: 'Category', value: 'Mobile' },
                { label: 'Manufacturer', value: 'Apple' },
                { label: 'Warranty', value: '12 Months' },
                { label: 'Serial number', value: '358607726380311' },
                { label: 'Ships From', value: 'United States' },
              ]}
            />
          </Grid>
        </Grid>
      </Container>

      <ReviewEcommerce
        ratingNumber={product?.totalRatings as number}
        reviewNumber={product?.totalReviews as number}
        reviews={product?.reviews as IProductReview[]}
        ratings={product?.ratings as IRatingItem[]}
        productID={product?.id as string}
      />
    </>
  );

  return (
    <>
      {productLoading && renderSkeleton}

      {productError && renderError}

      {product && renderProduct}
    </>
  );
}
