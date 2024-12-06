import type { BoxProps } from '@mui/material/Box';
import type { IPricingMarketing } from 'src/types/pricing';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { PricingMarketingCard } from './pricing-marketing-card';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  plans: IPricingMarketing[];
};

export function PricingMarketing({ plans, sx, ...other }: Props) {
  return (
    <Box
      component="section"
      sx={{
        pt: 10,
        pb: { xs: 5, md: 10 },
        ...sx,
      }}
      {...other}
    >
      <Container>
        <Stack
          spacing={5}
          direction={{ xs: 'column', md: 'row' }}
          justifyContent={{ md: 'space-between' }}
          alignItems={{ xs: 'center', md: 'flex-end' }}
          sx={{ mb: { xs: 5, md: 10 } }}
        >
          <Stack
            spacing={3}
            sx={{
              maxWidth: 480,
              mx: { xs: 'auto', md: 'unset' },
              textAlign: { xs: 'center', md: 'unset' },
            }}
          >
            <Typography variant="overline" sx={{ color: 'text.disabled' }}>
              Pricing
            </Typography>

            <Typography variant="h2"> Our pricing</Typography>

            <Typography sx={{ color: 'text.secondary' }}>
              Choose your plan and make modern online conversation magic.
            </Typography>
          </Stack>

          <Box display="flex" alignItems="center" sx={{ typography: 'overline' }}>
            MONTHLY
            <Switch
              defaultChecked
              inputProps={{ id: 'plan-checkbox', 'aria-label': 'Plan checkbox' }}
            />
            YEARLY (save 10%)
          </Box>
        </Stack>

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
            <PricingMarketingCard key={plan.license} plan={plan} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
