import type { IPricingHome } from 'src/types/pricing';
import type { Theme, SxProps } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';
import { varAlpha, stylesMode } from 'src/theme/styles';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = {
  sx?: SxProps<Theme>;
  plan: IPricingHome;
};

const iconPath = (name: string) => `${CONFIG.site.assetURL}/assets/icons/platforms/${name}`;

export function PricingHomeCard({ plan, sx }: Props) {
  const theme = useTheme();

  const isStandardLicense = plan.license === 'Standard';
  const isPlusLicense = plan.license === 'Plus';
  const isExtendedLicense = plan.license === 'Extended';

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 5,
        borderRadius: 2,
        position: 'relative',
        bgcolor: 'transparent',
        boxShadow: theme.customShadows.card,
        ...(isPlusLicense && { py: 10 }),
        [theme.breakpoints.up('md')]: {
          boxShadow: 'none',
          ...(isPlusLicense && {
            boxShadow: `-24px 24px 72px -8px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
            [stylesMode.dark]: {
              boxShadow: `-24px 24px 72px -8px ${varAlpha(theme.vars.palette.common.blackChannel, 0.24)}`,
            },
          }),
        },
        ...sx,
      }}
    >
      {isPlusLicense && (
        <Label color="info" sx={{ position: 'absolute', top: 40, left: 40 }}>
          POPULAR
        </Label>
      )}

      <Stack spacing={5}>
        <Box display="flex">
          <Box component="span" sx={{ flexGrow: 1, typography: 'h5' }}>
            {plan.license}
          </Box>

          <Box gap={0.5} display="flex">
            <Box component="span" sx={{ typography: 'h4' }}>
              $
            </Box>
            <Box component="span" sx={{ typography: 'h3' }}>
              {plan.price}
            </Box>
          </Box>
        </Box>

        <Box gap={1.5} display="flex">
          <Box
            component="img"
            loading="lazy"
            alt="JavaScript"
            src={iconPath('ic-js.svg')}
            sx={{ width: 24, height: 24 }}
          />
          {!isStandardLicense && (
            <>
              <Box
                component="img"
                loading="lazy"
                alt="TypeScript"
                src={iconPath('ic-ts.svg')}
                sx={{ width: 24, height: 24 }}
              />
              <Box
                component="img"
                loading="lazy"
                alt="Figma"
                src={iconPath('ic-figma.svg')}
                sx={{ width: 24, height: 24 }}
              />
            </>
          )}
        </Box>

        <Stack spacing={2.5}>
          {plan.commons.map((option) => (
            <Box
              key={option}
              gap={1.5}
              display="flex"
              alignItems="center"
              sx={{ typography: 'body2' }}
            >
              <Iconify width={20} icon="eva:checkmark-fill" sx={{ color: 'primary.main' }} />
              {option}
            </Box>
          ))}

          <Divider sx={{ borderStyle: 'dashed' }} />

          {plan.options.map((option) => (
            <Box
              key={option.title}
              gap={1.5}
              display="flex"
              alignItems="center"
              sx={{
                typography: 'body2',
                ...(option.disabled && { color: 'text.disabled' }),
              }}
            >
              <Iconify
                width={20}
                icon={option.disabled ? 'eva:close-outline' : 'eva:checkmark-fill'}
                sx={{
                  color: 'primary.main',
                  ...(option.disabled && { color: 'currentColor' }),
                }}
              />
              {option.title}
            </Box>
          ))}
        </Stack>

        <Button
          size="large"
          fullWidth
          variant={isStandardLicense ? 'outlined' : 'contained'}
          color={isExtendedLicense ? 'primary' : 'inherit'}
          target="_blank"
          rel="noopener"
          href={paths.zoneStore}
        >
          Choose package
        </Button>
      </Stack>
    </Paper>
  );
}
