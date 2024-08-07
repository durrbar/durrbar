import { m } from 'framer-motion';

import { Box } from '@mui/material';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import { paths } from 'src/routes/paths-old';

import { useResponsive } from 'src/hooks/use-responsive';

import { varAlpha } from 'src/theme/styles';

import { Image } from 'src/components/image';
import { Iconify } from 'src/components/iconify';
import { varFade, MotionViewport } from 'src/components/animate';

import { SectionTitle } from './components/section-title';

// ----------------------------------------------------------------------

export default function HomeLookingFor() {
  const mdUp = useResponsive('up', 'md');

  const renderBtn = (
    <Button
      color="inherit"
      size="large"
      variant="outlined"
      rel="noopener"
      href={paths.about}
      endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />}
    >
      More about Durrbar
    </Button>
  );

  const renderDescription = (
    <Stack
      sx={{
        textAlign: {
          xs: 'center',
          md: 'left',
        },
      }}
    >
      <SectionTitle
        caption="Looking For"
        title="Home Delivery"
        txtGradient=" Services?"
        description="The best home delivery service in town. We provide delivery service for Clothes, Grocery,
          Cosmetics, Foods, Pastry Cake etc."
        sx={{ mb: { md: 3 } }}
      />

      {mdUp && <m.div variants={varFade().inDown}> {renderBtn} </m.div>}
    </Stack>
  );

  return (
    <Box
      sx={{
        bgcolor: (theme) => varAlpha(theme.vars.palette.grey['500'], 0.04),
      }}
    >
      <Container
        component={MotionViewport}
        sx={{
          py: { xs: 10, md: 15 },
        }}
      >
        <Grid
          container
          alignItems="center"
          justifyContent="space-between"
          spacing={{ xs: 5, md: 1 }}
        >
          <Grid xs={12} md={4}>
            {renderDescription}
          </Grid>

          <Grid xs={12} md={6} sx={{ mx: 'auto' }}>
            <m.div variants={varFade().inUp}>
              <Image
                disabledEffect
                alt="Delivery By Truck"
                src="/assets/illustrations/delivery/transportation-delivery-by-truck.png"
              />
            </m.div>
          </Grid>

          {!mdUp && (
            <Grid xs={12} sx={{ textAlign: 'center' }}>
              {renderBtn}
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}
