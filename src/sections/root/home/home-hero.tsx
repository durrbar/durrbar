import Image from 'next/image';
import { m, useScroll } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { useResponsive } from 'src/hooks/use-responsive';

import { CONFIG } from 'src/config-global';
import { secondaryFont } from 'src/theme/core';
import { HEADER } from 'src/layouts/config-layout';
import { bgBlur, varAlpha, bgGradient, textGradient } from 'src/theme/styles';

import { varFade, MotionContainer } from 'src/components/animate';

// ----------------------------------------------------------------------

const StyledRoot = styled('div')(({ theme }) => ({
  ...bgGradient({
    color: `0deg, ${varAlpha(theme.vars.palette.background.defaultChannel, 0.9)}, ${varAlpha(theme.vars.palette.background.defaultChannel, 0.9)}`,
    imgUrl: `/assets/background/background-3.webp`,
  }),
  width: '100%',
  height: '100vh',
  position: 'relative',
  [theme.breakpoints.up('md')]: {
    top: 0,
    left: 0,
    position: 'fixed',
  },
}));

const StyledWrapper = styled('div')(({ theme }) => ({
  height: '100%',
  overflow: 'hidden',
  position: 'relative',
  [theme.breakpoints.up('md')]: {
    marginTop: HEADER.H_DESKTOP_OFFSET,
  },
}));

const StyledTextGradient = styled(m.h1)(({ theme }) => ({
  ...textGradient(`300deg, #0061FC 0%, #EC1C24 25%, #0061FC 50%, #EC1C24 75%, #0061FC 100%`),
  padding: 0,
  marginTop: 8,
  lineHeight: 1,
  marginBottom: 24,
  letterSpacing: 8,
  textAlign: 'center',
  backgroundSize: '400%',
  fontSize: `${64 / 16}rem`,
  fontWeight: 900,
  fontFamily: secondaryFont,
  [theme.breakpoints.up('md')]: {
    fontSize: `${96 / 16}rem`,
  },
}));

const StyledEllipseTop = styled('div')(({ theme }) => ({
  top: -80,
  width: 480,
  right: -80,
  height: 480,
  borderRadius: '50%',
  position: 'absolute',
  filter: 'blur(100px)',
  WebkitFilter: 'blur(100px)',
  backgroundColor: varAlpha(theme.vars.palette.primary.darkerChannel, 0.12),
}));

const StyledEllipseBottom = styled('div')(({ theme }) => ({
  height: 400,
  bottom: -200,
  left: '10%',
  right: '10%',
  borderRadius: '50%',
  position: 'absolute',
  filter: 'blur(100px)',
  WebkitFilter: 'blur(100px)',
  backgroundColor: varAlpha(theme.vars.palette.primary.darkerChannel, 0.12),
}));

type StyledPolygonProps = {
  opacity?: number;
  anchor?: 'left' | 'right';
};

const StyledPolygon = styled('div')<StyledPolygonProps>(
  ({ opacity = 1, anchor = 'left', theme }) => ({
    ...bgBlur({
      color: varAlpha(theme.vars.palette.background.defaultChannel, opacity),
    }),
    zIndex: 9,
    bottom: 0,
    height: 80,
    width: '50%',
    position: 'absolute',
    clipPath: 'polygon(0% 0%, 100% 100%, 0% 100%)',
    ...(anchor === 'left' && {
      left: 0,
    }),
    ...(anchor === 'right' && {
      right: 0,
      transform: 'scaleX(-1)',
    }),
  })
);

// ----------------------------------------------------------------------

export default function HomeHero() {
  const mdUp = useResponsive('up', 'md');

  const heroRef = useRef<HTMLDivElement | null>(null);

  const { scrollY } = useScroll();

  const [percent, setPercent] = useState(0);

  const getScroll = useCallback(() => {
    let heroHeight = 0;

    if (heroRef.current) {
      heroHeight = heroRef.current.offsetHeight;
    }

    scrollY.on('change', (scrollHeight) => {
      const scrollPercent = (scrollHeight * 100) / heroHeight;

      setPercent(Math.floor(scrollPercent));
    });
  }, [scrollY]);

  useEffect(() => {
    getScroll();
  }, [getScroll]);

  const opacity = 1 - percent / 100;

  const hide = percent > 120;

  const renderDescription = (
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{
        height: 1,
        mx: 'auto',
        maxWidth: 480,
        opacity: opacity > 0 ? opacity : 0,
        mt: {
          md: `-${HEADER.H_DESKTOP + percent * 2.5}px`,
        },
      }}
    >
      <m.div variants={varFade().in}>
        <Typography
          variant="h2"
          fontWeight={800}
          sx={{
            textAlign: 'center',
            color: 'text.primary',
          }}
        >
          Start a <br />
          New Lifestyle with
        </Typography>
      </m.div>

      <m.div variants={varFade().in}>
        <StyledTextGradient
          animate={{ backgroundPosition: '200% center' }}
          transition={{
            repeatType: 'reverse',
            ease: 'linear',
            duration: 20,
            repeat: Infinity,
          }}
        >
          Durrbar
        </StyledTextGradient>
      </m.div>
      <Stack spacing={3} sx={{ textAlign: 'center' }}>
        <Stack spacing={2} direction="row" justifyContent="center">
          {['users', 'bag', 'buy', 'message'].map((image) => (
            <m.div key={image} variants={varFade().in}>
              <Box
                alt={image}
                component="img"
                src={`${CONFIG.site.basePath}/assets/icons/glass/ic-glass-${image}.svg`}
                sx={{ width: 30, height: 30 }}
              />
            </m.div>
          ))}
        </Stack>
        <Divider />

        <m.div variants={varFade().in}>
          <Stack spacing={0.75} direction="row" alignItems="center" justifyContent="center">
            <Rating readOnly value={4.95} precision={0.1} max={5} />
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              <Box component="strong" sx={{ mr: 0.5, color: 'text.primary' }}>
                4.96/5
              </Box>
              (99+ reviews)
            </Typography>
          </Stack>
        </m.div>

        <Stack spacing={2} direction="column" justifyContent="center">
          <m.div variants={varFade().in}>
            <Typography
              variant="body2"
              sx={{
                color: 'text.primary',
                textAlign: 'center',
              }}
            >
              The Company of Solution. To provide you the best experiance in life.
              <br />
              The best home delivery service in town. We provide delivery service for Clothes,
              Grocery, Cosmetics, Foods, Pastry Cake etc.
            </Typography>
          </m.div>
        </Stack>
      </Stack>
    </Stack>
  );

  const renderImage = (
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{
        height: 1,
        opacity: opacity > 0 ? opacity : 0,
        mt: {
          md: `-${HEADER.H_DESKTOP + percent * 2.5}px`,
        },
      }}
    >
      <Image priority alt="Logo" width="500" height="500" src="/logo/durrbar-icon.svg" />
    </Stack>
  );

  const renderPolygons = (
    <>
      <StyledPolygon />
      <StyledPolygon anchor="right" opacity={0.48} />
      <StyledPolygon anchor="right" opacity={0.48} sx={{ height: 48, zIndex: 10 }} />
      <StyledPolygon anchor="right" sx={{ zIndex: 11, height: 24 }} />
    </>
  );

  const renderEllipses = (
    <>
      {mdUp && <StyledEllipseTop />}
      <StyledEllipseBottom />
    </>
  );

  return (
    <>
      <StyledRoot
        ref={heroRef}
        sx={{
          ...(hide && {
            opacity: 0,
          }),
        }}
      >
        <StyledWrapper>
          <Container component={MotionContainer} sx={{ height: 1 }}>
            <Grid container columnSpacing={{ md: 10 }} sx={{ height: 1 }}>
              <Grid xs={12} md={6}>
                {renderDescription}
              </Grid>

              {mdUp && <Grid md={6}>{renderImage}</Grid>}
            </Grid>
          </Container>

          {renderEllipses}
        </StyledWrapper>
      </StyledRoot>

      {mdUp && renderPolygons}

      <Box sx={{ height: { md: '100vh' }, mb: { md: `-${HEADER.H_DESKTOP}px` } }} />
    </>
  );
}
