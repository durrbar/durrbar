import type { StackProps } from '@mui/material/Stack';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { fPercent, fCurrency } from 'src/utils/format-number';

import { varAlpha } from 'src/theme/styles';
import { customShadows } from 'src/theme/core';

// ----------------------------------------------------------------------

type Props = {
  tax: number;
  total: number;
  empty: boolean;
  subtotal: number;
  shippingCharge: number;
  discount: number;
  onApplyDiscount: (code: string) => void;
};

export default function CartSummary({
  empty,
  tax,
  total,
  subtotal,
  shippingCharge,
  discount,
  onApplyDiscount,
}: Props) {
  const theme = useTheme();

  const [code, setCode] = useState('');

  const displayShipping = shippingCharge !== null ? 'Free' : '-';

  return (
    <Stack
      spacing={3}
      sx={{
        p: 5,
        borderRadius: 2,
        border: () => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
        boxShadow: customShadows(theme.palette.mode).z1,
      }}
    >
      <Typography variant="h6"> Summary </Typography>

      <Stack spacing={2}>
        <Row label="Subtotal" value={subtotal ? fCurrency(subtotal) : '0'} />

        <Row
          label="Shipping"
          value={shippingCharge ? fCurrency(shippingCharge) : displayShipping}
        />

        <Row label="Discount" value={`-${fCurrency(discount)}`} />

        <Row label="Tax" value={fPercent(tax)} />
      </Stack>

      <TextField
        hiddenLabel
        placeholder="Discount Code"
        onChange={(e) => {
          setCode(e.target.value);
        }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Button onClick={() => onApplyDiscount(code)}>Apply</Button>
            </InputAdornment>
          ),
        }}
      />

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Row
        label="Total"
        value={fCurrency(total)}
        sx={{
          typography: 'h6',
          '& span': { typography: 'h6' },
        }}
      />

      <Button
        component={RouterLink}
        disabled={empty}
        href={paths.checkout}
        size="large"
        variant="contained"
        color="inherit"
      >
        Checkout
      </Button>
    </Stack>
  );
}

// ----------------------------------------------------------------------

type RowProps = StackProps & {
  label: string;
  value: string;
};

function Row({ label, value, sx, ...other }: RowProps) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{ typography: 'subtitle2', ...sx }}
      {...other}
    >
      <Box component="span" sx={{ typography: 'body2' }}>
        {label}
      </Box>
      {value}
    </Stack>
  );
}
