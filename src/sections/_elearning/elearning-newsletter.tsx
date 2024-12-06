import type { BoxProps } from '@mui/material/Box';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import InputBase from '@mui/material/InputBase';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { CONFIG } from 'src/config-global';
import { textGradient } from 'src/theme/styles';

import { Image } from 'src/components/image';

// ----------------------------------------------------------------------

export function ElearningNewsletter({ sx, ...other }: BoxProps) {
  return (
    <Box
      component="section"
      sx={{
        overflow: 'hidden',
        position: 'relative',
        bgcolor: 'primary.lighter',
        py: { xs: 10, md: 15 },
        ...sx,
      }}
      {...other}
    >
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          my: 'auto',
          width: 760,
          height: 760,
          opacity: 0.24,
          position: 'absolute',
          transform: 'translateX(-50%)',
        }}
      >
        <Box
          component={m.img}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
          alt="Texture"
          loading="lazy"
          src={`${CONFIG.site.assetURL}/assets/background/texture-3.webp`}
        />
      </Box>

      <Container>
        <Grid
          container
          spacing={{ xs: 5, md: 3 }}
          alignItems={{ md: 'center' }}
          justifyContent={{ md: 'space-around' }}
          direction={{ xs: 'column-reverse', md: 'row' }}
        >
          <Grid xs={12} md={5} sx={{ textAlign: 'center', color: 'grey.800' }}>
            <Box gap={2} display="flex" alignItems="center" justifyContent="center">
              <Box component="span" sx={{ textAlign: 'right', typography: 'h4' }}>
                Register now for get
                <br /> discount every courses
              </Box>
              <Box
                component="span"
                sx={(theme) => ({
                  ...textGradient(
                    `90deg, ${theme.vars.palette.primary.main} 20%, ${theme.vars.palette.secondary.main} 100%`
                  ),
                  typography: 'h1',
                })}
              >
                20%
              </Box>
            </Box>

            <Typography sx={{ mt: 2.5, mb: 5 }}>
              Nam ipsum risus, rutrum vitae, vestibulum eu, molestie vel, lacus. Sed magna purus,
              fermentum eu
            </Typography>

            <InputBase
              fullWidth
              placeholder="Enter your email"
              endAdornment={
                <InputAdornment position="end">
                  <Button color="primary" size="large" variant="contained">
                    Register
                  </Button>
                </InputAdornment>
              }
              inputProps={{
                id: 'email-input',
              }}
              sx={{
                pr: 0.5,
                pl: 1.5,
                height: 56,
                borderRadius: 1,
                color: 'text.secondary',
                bgcolor: 'common.white',
              }}
            />
          </Grid>

          <Grid xs={12} md={4}>
            <Image
              alt="newsletter"
              src={`${CONFIG.site.assetURL}/assets/illustrations/marketing/message.png`}
              sx={{ maxWidth: 366, mx: 'auto' }}
            />
          </Grid>
        </Grid>
      </Container>

      <Box
        sx={{
          top: 0,
          right: 0,
          bottom: 0,
          my: 'auto',
          width: 760,
          height: 760,
          opacity: 0.24,
          position: 'absolute',
          transform: 'translateX(50%)',
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Box
          component={m.img}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
          alt="Texture"
          loading="lazy"
          src={`${CONFIG.site.assetURL}/assets/background/texture-3.webp`}
        />
      </Box>
    </Box>
  );
}
