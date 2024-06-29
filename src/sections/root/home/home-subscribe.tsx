import type { MotionProps } from 'framer-motion';
import type { BoxProps } from '@mui/material/Box';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import { useTheme } from '@mui/material/styles';
import InputAdornment from '@mui/material/InputAdornment';
import { outlinedInputClasses } from '@mui/material/OutlinedInput';

import { varAlpha, bgGradient } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';
import { varFade, MotionContainer } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function HomeSubscribe() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        ...bgGradient({
          color: `0deg, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.8)}, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.8)}`,
          imgUrl: `/assets/background/background-3.webp`,
        }),
        height: { md: 560 },
        py: { xs: 10, md: 10 },
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Container component={MotionContainer}>
        <Box
          sx={{
            textAlign: { xs: 'center' },
          }}
        >
          <div>
            <Stack
              spacing={{ xs: 1.5, md: 2 }}
              display="inline-flex"
              direction="row"
              sx={{ color: 'common.white' }}
            >
              <TextAnimate
                text="Subscribe"
                sx={{ color: 'primary.main' }}
                variants={varFade().inRight}
              />
              <TextAnimate text="our" />
              <TextAnimate text="mail" />
              <TextAnimate text="list..." />
            </Stack>
          </div>

          <m.div variants={varFade().in}>
            <TextField
              variant="outlined"
              fullWidth
              placeholder="Subscribe our mail list..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="tabler:mail" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Button color="primary" size="large" variant="contained" sx={{ mr: -1 }}>
                      Subscribe
                    </Button>
                  </InputAdornment>
                ),
              }}
              sx={{
                mt: 5,
                maxWidth: 500,
                [`& .${outlinedInputClasses.root}`]: {
                  bgcolor: 'grey.400',
                },
                [`& .${outlinedInputClasses.input}`]: {
                  typography: 'subtitle1',
                },
              }}
            />
          </m.div>
        </Box>
      </Container>
    </Box>
  );
}

// ----------------------------------------------------------------------

type TextAnimateProps = BoxProps &
  MotionProps & {
    text: string;
  };

function TextAnimate({ text, variants, sx, ...other }: TextAnimateProps) {
  return (
    <Box
      component={m.div}
      sx={{
        typography: 'h1',
        overflow: 'hidden',
        display: 'inline-flex',
        ...sx,
      }}
      {...other}
    >
      {text.split('').map((letter, index) => (
        <m.span key={index} variants={variants || varFade().inUp}>
          {letter}
        </m.span>
      ))}
    </Box>
  );
}
