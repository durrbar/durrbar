import { m } from 'framer-motion';
// @mui
import { alpha } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
// hooks
import { useResponsive } from 'src/hooks/use-responsive';
// routes
import { paths } from 'src/routes/paths';
// components
import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import { MotionViewport, varFade } from 'src/components/animate';
import { Box } from '@mui/material';
import { assetsUrl } from 'src/config-global';

// ----------------------------------------------------------------------

export default function HomeLookingFor() {
  const mdUp = useResponsive('up', 'md');

  const renderBtn = (
    <Button
      color="inherit"
      size="large"
      variant="outlined"
      target="_blank"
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
      <m.div variants={varFade().inDown}>
        <Typography variant="overline" component="div" sx={{ color: 'text.disabled' }}>
          Looking For
        </Typography>
      </m.div>

      <m.div variants={varFade().inDown}>
        <Typography
          variant="h2"
          sx={{
            mt: 3,
          }}
        >
          Home Delivery Services?
        </Typography>
      </m.div>

      <m.div variants={varFade().inDown}>
        <Typography sx={{ mt: 3, mb: { md: 3 }, color: 'text.secondary' }}>
          The best home delivery service in town. We provide delivery service for Clothes, Grocery,
          Cosmetics, Foods, Pastry Cake etc.
        </Typography>
      </m.div>

      {mdUp && <m.div variants={varFade().inDown}> {renderBtn} </m.div>}
    </Stack>
  );

  return (
    <Box
      sx={{
        bgcolor: (theme) => alpha(theme.palette.grey[500], 0.04),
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
                src={`${assetsUrl}/assets/illustrations/delivery/transportation_delivery_by_truck.png`}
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
