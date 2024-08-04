import type { ColorType } from 'src/theme/core';
import type { BoxProps } from '@mui/material/Box';

import { memo } from 'react';

import Box from '@mui/material/Box';

// ----------------------------------------------------------------------

interface Props extends BoxProps {
  size?: number;
  color?: ColorType;
}

function Dot({ size = 24, color = 'primary', sx }: Props) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        zIndex: 10,
        position: 'absolute',
        borderRadius: '50%',
        background: (theme) =>
          `linear-gradient(to bottom, ${theme.vars.palette[color].light}, ${theme.vars.palette[color].main})`,
        boxShadow: (theme) => `inset 0px -2px 4px ${theme.vars.palette[color].darker}`,
        ...sx,
      }}
    />
  );
}
export default memo(Dot);
