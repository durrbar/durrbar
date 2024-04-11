import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
// components
import Image from 'src/components/image';
import { MotionViewport, varFade } from 'src/components/animate';
import { assetsUrl } from 'src/config-global';
import { Fab } from '@mui/material';
import Iconify from 'src/components/iconify';
import { useBoolean } from 'src/hooks/use-boolean';
import { PlayerDialog } from 'src/components/player';

// ----------------------------------------------------------------------

export default function HomeVideo() {
  const theme = useTheme();

  const videoOpen = useBoolean();

  const renderDescription = (
    <Stack alignItems="center" sx={{ mb: 5 }} spacing={3}>
      <m.div variants={varFade().inUp}>
        <Typography component="div" variant="overline" sx={{ color: 'primary.main' }}>
          Switch to new lifestyle.
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography variant="h2" sx={{ color: 'text.primary' }}>
          Our Vission
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography sx={{ color: 'text.secondary' }}>Make life more easier than before.</Typography>
      </m.div>
    </Stack>
  );

  // const renderImg = (
  //   <Image
  //     src={assetsUrl+`/assets/images/about/vision.jpg`}
  //     alt="about-vision"
  //     overlay={alpha(theme.palette.grey[900], 0.48)}
  //   />
  // );

  const renderImg = (
    <m.div variants={varFade().inUp}>
      <Image
        src={assetsUrl + `/assets/images/about/vision.jpg`}
        alt="about-vision"
        overlay={alpha(theme.palette.grey[900], 0.48)}
        sx={{
          borderRadius: 2,
          boxShadow: (theme) => `-40px 40px 80px ${alpha(theme.palette.common.black, 0.24)}`,
        }}
      />
    </m.div>
  );

  const renderLogo = (
    <Stack
      direction="row"
      flexWrap="wrap"
      alignItems="center"
      justifyContent="center"
      sx={{
        width: 1,
        zIndex: 9,
        bottom: 0,
        opacity: 0.48,
        position: 'absolute',
        py: { xs: 1.5, md: 2.5 },
      }}
    >
      {['ibm', 'lya', 'spotify', 'netflix', 'hbo', 'amazon'].map((logo) => (
        <Box
          component={m.img}
          key={logo}
          variants={varFade().in}
          alt={logo}
          src={`/assets/icons/brands/ic_brand_${logo}.svg`}
          sx={{
            m: { xs: 1.5, md: 2.5 },
            height: { xs: 20, md: 32 },
          }}
        />
      ))}
    </Stack>
  );

  return (
    <>
      <Box
        sx={{
          textAlign: 'center',
          pt: { xs: 10, md: 15 },
          pb: { xs: 10, md: 20 },
          bgcolor: (theme) => alpha(theme.palette.grey[500], 0.04),
        }}
      >
        <Container component={MotionViewport}>
          {renderDescription}

          <Box
            sx={{
              borderRadius: 2,
              display: 'flex',
              overflow: 'hidden',
              position: 'relative',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {renderImg}

            {renderLogo}

            <Fab onClick={videoOpen.onTrue} sx={{ position: 'absolute', zIndex: 9 }}>
              <Iconify icon="solar:play-broken" width={24} />
            </Fab>
          </Box>
        </Container>
      </Box>

      <PlayerDialog
        open={videoOpen.value}
        onClose={videoOpen.onFalse}
        videoPath={'https://youtu.be/3vDyCnOHo7w'}
      />
    </>
  );
}
