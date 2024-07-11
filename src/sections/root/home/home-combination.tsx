import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths-old';

import { useResponsive } from 'src/hooks/use-responsive';

import { Image } from 'src/components/image';
import { Iconify } from 'src/components/iconify';
import { varFade, MotionViewport } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function HomeCombination() {
  const mdUp = useResponsive('up', 'md');

  const visitBtn = (
    <m.div variants={varFade().inLeft}>
      <Button
        size="large"
        color="inherit"
        variant="outlined"
        target="_blank"
        rel="noopener"
        href={paths.about}
        endIcon={<Iconify icon="carbon:chevron-right" width={16} />}
        sx={{ ...(mdUp && { mt: 5 }) }}
      >
        More about Durrbar
      </Button>
    </m.div>
  );

  return (
    <Container
      component={MotionViewport}
      sx={{
        position: 'relative',
        pt: { xs: 5, md: 10 },
        pb: { xs: 10, md: 15 },
        textAlign: { xs: 'center', md: 'left' },
      }}
    >
      <Box
        sx={{
          borderRadius: 3,
          p: { xs: 2, md: 10 },
          bgcolor: { xs: 'transparent', md: 'background.neutral' },
        }}
      >
        <m.div variants={varFade().inUp}>
          <Typography variant="overline" sx={{ color: 'text.disabled' }}>
            Perfect combination
          </Typography>
        </m.div>

        <m.div variants={varFade().inUp}>
          <Typography variant="h3" sx={{ my: 3 }}>
            Looking For a <br />
            Home Delivery Services?
          </Typography>
        </m.div>

        <m.div variants={varFade().inUp}>
          <Typography
            sx={{
              color: 'text.secondary',
              maxWidth: 360,
              mx: {
                xs: 'auto',
                md: 'unset',
              },
            }}
          >
            The best home delivery service in town. We provide delivery service for Clothes,
            Grocery, Cosmetics, Foods, Pastry Cake etc.
          </Typography>
        </m.div>

        {mdUp && visitBtn}
      </Box>

      <Box
        sx={{
          top: { md: -90 },
          right: { md: -70 },
          my: { xs: 8, md: 0 },
          position: { md: 'absolute' },
        }}
      >
        <m.div variants={varFade().inDown}>
          <Image
            alt="minimal dashboard"
            src="/assets/illustrations/delivery/home_delivery_isometric.svg"
            sx={{
              maxWidth: { md: 790 },
            }}
          />
        </m.div>
      </Box>

      {!mdUp && visitBtn}
    </Container>
  );
}
