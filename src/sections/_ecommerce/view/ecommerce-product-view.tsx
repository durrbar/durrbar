'use client';

import type { IRatingItem, IProductItem, IProductReview } from 'src/types/product';

import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import { Box, Typography } from '@mui/material';

import { Iconify } from 'src/components/iconify';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import ReviewEcommerce from '../../review/ecommerce/review-ecommerce';
import {
  EcommerceProductDetailsSummary,
  EcommerceProductDetailsCarousel,
  EcommerceProductDetailsDescription,
} from '../product/details';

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

export default function EcommerceProductView({ product }: { product: IProductItem }) {
  return (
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
            <EcommerceProductDetailsSummary product={product as IProductItem} />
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
}
