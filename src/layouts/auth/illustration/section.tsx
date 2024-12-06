import type { BoxProps } from '@mui/material/Box';
import type { Breakpoint } from '@mui/material/styles';

import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

type SectionProps = BoxProps & {
  layoutQuery: Breakpoint;
};

export function Section({ sx, layoutQuery }: SectionProps) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: 'none',
        flex: '1 1 auto',
        [theme.breakpoints.up(layoutQuery)]: {
          display: 'flex',
        },
        ...sx,
      }}
    >
      <Box
        component="img"
        alt="Sign in"
        src={`${CONFIG.site.assetURL}/assets/illustrations/auth/security.svg`}
        sx={{ width: 1 }}
      />
    </Box>
  );
}
