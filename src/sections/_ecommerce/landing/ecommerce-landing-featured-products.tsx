import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import { _products } from 'src/_mock/zone';

import Iconify from 'src/components/iconify';

import EcommerceProductItemHot from '../product/item/ecommerce-product-item-hot';
import EcommerceProductItemCountDown from '../product/item/ecommerce-product-item-count-down';

// ----------------------------------------------------------------------

export default function EcommerceLandingFeaturedProducts() {
  const path = usePathname();

  const isHome = path === '/';

  const mdUp = useResponsive('up', 'md');

  const viewAllBtn = (
    <Button
      color="inherit"
      component={RouterLink}
      href={paths.eCommerce.root}
      endIcon={<Iconify icon="carbon:chevron-right" />}
    >
      Latest Products
    </Button>
  );

  return (
    <Container
      sx={{
        py: { xs: 5, md: 8 },
      }}
    >
      <Stack
        sx={{ mb: 8 }}
        direction="row"
        alignItems="center"
        justifyContent={{ xs: 'center', md: 'space-between' }}
      >
        <Typography
          variant="h3"
          sx={{
            textAlign: { xs: 'center', md: 'unset' },
          }}
        >
          Featured Products
        </Typography>

        {isHome && mdUp && viewAllBtn}
      </Stack>

      <Grid container spacing={3}>
        <Grid xs={12} lg={8}>
          <Box
            gap={3}
            display="grid"
            gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
          >
            {_products.slice(1, 3).map((product, index) => (
              <EcommerceProductItemCountDown
                key={product.id}
                product={product}
                color={index === 0 ? 'primary' : 'secondary'}
              />
            ))}
          </Box>
        </Grid>

        <Grid xs={12} lg={4}>
          <Box
            gap={3}
            display="grid"
            gridTemplateColumns={{
              xs: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
              lg: 'repeat(2, 1fr)',
            }}
          >
            {_products.slice(4, 8).map((product) => (
              <EcommerceProductItemHot key={product.id} product={product} />
            ))}
          </Box>
        </Grid>
      </Grid>

      {isHome && !mdUp && (
        <Stack alignItems="center" sx={{ mt: 8 }}>
          {viewAllBtn}
        </Stack>
      )}
    </Container>
  );
}
