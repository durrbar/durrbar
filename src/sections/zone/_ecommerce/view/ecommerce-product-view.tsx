'use client';

import { useCallback, useEffect } from 'react';

import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { _products } from 'src/_mock/zone';
import { useBoolean } from 'src/hooks/use-boolean';
import { SplashScreen } from 'src/components/loading-screen';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import ReviewEcommerce from '../../review/ecommerce/review-ecommerce';
import EcommerceProductDetailsInfo from '../product/details/ecommerce-product-details-info';
import EcommerceProductDetailsCarousel from '../product/details/ecommerce-product-details-carousel';
import EcommerceProductDetailsDescription from '../product/details/ecommerce-product-details-description';
import { useGetProduct } from 'src/api/product';
import ProductDetailsCarousel from 'src/sections/product/product-details-carousel';
import ProductDetailsSummary from 'src/sections/product/product-details-summary';
import { useCheckoutContext } from 'src/sections/checkout/context';
import EmptyContent from 'src/components/empty-content';
import { Button } from '@mui/material';
import Iconify from 'src/components/iconify';
import { RouterLink } from 'src/routes/components';
import { paths } from 'src/routes/paths';
import EcommerceProductDetailsSummary from '../product/details/ecommerce-product-details-summary';
import { useDispatch } from 'src/redux/store';
import { getProduct } from 'src/redux/slices/product';
import { useParams } from 'src/routes/hooks';
import { useProduct } from 'src/sections/product/hooks';
import { IProductItem, IRatingItem } from 'src/types/product';
import { IReviewItem } from 'src/types/review';

// ----------------------------------------------------------------------

function useInitial() {
  const dispatch = useDispatch();

  const params = useParams();

  const { id } = params;

  const getProductCallback = useCallback(() => {
    if (id) {
      dispatch(getProduct(id as string));
    }
  }, [dispatch, id]);

  useEffect(() => {
    getProductCallback();
  }, [getProductCallback]);

  return null;
}

export default function EcommerceProductView() {
  useInitial();

  const loading = useBoolean(true);

  const checkout = useCheckoutContext();

  const { product, productStatus } = useProduct();

  console.log('product', product);

  useEffect(() => {
    const fakeLoading = async () => {
      await new Promise((resolve) => setTimeout(resolve, 5000));
      loading.onFalse();
    };
    fakeLoading();
  }, [loading]);

  if (productStatus?.loading) {
    return <SplashScreen />;
  }

  const renderError = (
    <EmptyContent
      filled
      title={`${productStatus?.error?.message}`}
      action={
        <Button
          component={RouterLink}
          href={paths.product.root}
          startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
          sx={{ mt: 3 }}
        >
          Back to List
        </Button>
      }
      sx={{ py: 10 }}
    />
  );

  if (productStatus?.error) {
    return renderError;
  }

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
            <EcommerceProductDetailsSummary
              product={product as IProductItem}
              items={checkout.items}
              onAddCart={checkout.onAddToCart}
              onGotoStep={checkout.onGotoStep}
            />
          </Grid>
        </Grid>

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
        reviews={product?.reviews?.items as IReviewItem[]}
        ratings={product?.ratings as IRatingItem[]}
        productID={product?.id as string}
      />
    </>
  );
}
