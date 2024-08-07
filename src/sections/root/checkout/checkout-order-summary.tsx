import type { StackProps } from '@mui/material/Stack';
import type { ICheckoutItem } from 'src/types/checkout';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { fPercent, fCurrency } from 'src/utils/format-number';

import { varAlpha } from 'src/theme/styles';

import { Image } from 'src/components/image';
import { Iconify } from 'src/components/iconify';
import { TextMaxLine } from 'src/components/text-max-line';

import { IncrementerButton } from '../../_ecommerce/common';

// ----------------------------------------------------------------------

type Props = {
  tax: number;
  total: number;
  subTotal: number;
  shippingCharge: number;
  discount: number;
  items?: ICheckoutItem[];
  loading?: boolean;
  onDelete: (id: string) => void;
  onDecreaseQuantity: (id: string) => void;
  onIncreaseQuantity: (id: string) => void;
  onApplyDiscount: (code: string) => void;
};

export default function EcommerceCheckoutOrderSummary({
  tax,
  total,
  subTotal,
  shippingCharge,
  discount,
  items,
  loading,
  onDelete,
  onApplyDiscount,
  onDecreaseQuantity,
  onIncreaseQuantity,
}: Props) {
  const displayShipping = shippingCharge !== null ? 'Free' : '-';

  const [code, setCode] = useState('');

  return (
    <Stack
      spacing={3}
      sx={{
        p: 5,
        borderRadius: 2,
        border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
      }}
    >
      <Typography variant="h6"> Order Summary </Typography>

      {!!items?.length && (
        <>
          {items.map((item) => (
            <Item
              key={item.id}
              item={item}
              onDelete={() => onDelete(item.id)}
              onDecrease={() => onDecreaseQuantity(item.id)}
              onIncrease={() => onIncreaseQuantity(item.id)}
            />
          ))}

          <Divider sx={{ borderStyle: 'dashed' }} />
        </>
      )}

      <Stack spacing={2}>
        <Row label="Subtotal" value={subTotal ? fCurrency(subTotal) : '0'} />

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

      <LoadingButton
        size="large"
        variant="contained"
        color="inherit"
        type="submit"
        loading={loading}
      >
        Order Now
      </LoadingButton>
    </Stack>
  );
}

// ----------------------------------------------------------------------

type ItemProps = StackProps & {
  item: ICheckoutItem;
  onDelete: VoidFunction;
  onDecrease: VoidFunction;
  onIncrease: VoidFunction;
};

function Item({ item, onDecrease, onDelete, onIncrease, ...other }: ItemProps) {
  const { coverUrl, name, price, quantity, available } = item;
  return (
    <Stack direction="row" alignItems="flex-start" {...other}>
      <Image
        src={coverUrl}
        alt={coverUrl}
        sx={{
          mr: 2,
          width: 64,
          height: 64,
          flexShrink: 0,
          borderRadius: 1.5,
          bgcolor: 'background.neutral',
        }}
      />

      <Stack flexGrow={1}>
        <TextMaxLine variant="body2" line={1} sx={{ fontWeight: 'fontWeightMedium' }}>
          {name}
        </TextMaxLine>

        <Typography variant="subtitle2" sx={{ mt: 0.5, mb: 1.5 }}>
          {fCurrency(price)}
        </Typography>

        <IncrementerButton
          quantity={quantity}
          onDecrease={onDecrease}
          onIncrease={onIncrease}
          disabledDecrease={quantity <= 1}
          disabledIncrease={quantity >= available}
        />
      </Stack>

      <IconButton onClick={onDelete}>
        <Iconify icon="carbon:trash-can" />
      </IconButton>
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
