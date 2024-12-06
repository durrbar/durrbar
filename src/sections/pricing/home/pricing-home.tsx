import type { BoxProps } from '@mui/material/Box';
import type { IPricingHome } from 'src/types/pricing';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { varFade, MotionViewport } from 'src/components/animate';

import { PricingHomeCard } from './pricing-home-card';

// ----------------------------------------------------------------------

type Props = {
  plans: IPricingHome[];
};

function AnimatedDiv({ children }: { children: React.ReactNode }) {
  const variants = varFade({ distance: 24 }).inUp;
  return <m.div variants={variants}>{children}</m.div>;
}

export function PricingHome({ plans, sx, ...other }: BoxProps & Props) {
  return (
    <Box
      component="section"
      sx={{
        pt: { xs: 10, md: 15 },
        pb: { xs: 5, md: 10 },
        ...sx,
      }}
      {...other}
    >
      <Container component={MotionViewport}>
        <Box
          sx={{
            mx: 'auto',
            maxWidth: 480,
            textAlign: 'center',
            mb: { xs: 5, md: 10 },
          }}
        >
          <AnimatedDiv>
            <Typography variant="overline" sx={{ color: 'text.disabled' }}>
              pricing plans
            </Typography>
          </AnimatedDiv>

          <AnimatedDiv>
            <Typography variant="h2" sx={{ my: 3 }}>
              Transparent pricing
            </Typography>
          </AnimatedDiv>

          <AnimatedDiv>
            <Typography sx={{ color: 'text.secondary' }}>
              Choose from flexible pricing options designed to fit your business needs and budget
              with no hidden fees.
            </Typography>
          </AnimatedDiv>
        </Box>

        <Box
          gap={4}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
          sx={{ alignItems: 'center' }}
        >
          {plans.map((plan) => (
            <AnimatedDiv key={plan.license}>
              <PricingHomeCard plan={plan} />
            </AnimatedDiv>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
