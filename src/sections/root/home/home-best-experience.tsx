import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { Image } from 'src/components/image';
import { varFade, MotionViewport } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function HomeBestExperience() {
  return (
    <Container
      component={MotionViewport}
      sx={{
        pt: { xs: 10, md: 15 },
        pb: { xs: 5, md: 10 },
      }}
    >
      <Paper
        sx={{
          pb: 10,
          borderRadius: 3,
          textAlign: 'center',
          bgcolor: 'background.neutral',
        }}
      >
        <m.div variants={varFade().inUp}>
          <Image
            alt="cover"
            src="/assets/illustrations/delivery/home-delivery-isometric.svg"
            sx={{ maxWidth: 720, mx: 'auto' }}
          />
        </m.div>

        <Box sx={{ mt: 1, mx: 'auto', px: 3, maxWidth: 560 }}>
          <m.div variants={varFade().inDown}>
            <Typography variant="overline" sx={{ color: 'text.disabled' }}>
              best experience
            </Typography>
          </m.div>

          <m.div variants={varFade().inDown}>
            <Typography variant="h2" sx={{ my: 1 }}>
              <Box component="span" sx={{ color: 'primary.main' }}>
                {` Durrbar `}
              </Box>
              <Box component="span" sx={{ color: 'error.main' }}>
                {` Ecosystem `}
              </Box>
            </Typography>
          </m.div>

          <m.div variants={varFade().inDown}>
            <Typography sx={{ color: 'text.secondary' }}>
              We are providing a complete ecosystem that helps to scale lifestyle in a generic way
              which you never dream before.
            </Typography>
          </m.div>
        </Box>
      </Paper>
    </Container>
  );
}
