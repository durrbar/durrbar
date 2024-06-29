import type { ICheckoutItem } from 'src/types/checkout';

import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { TableRow, TableCell } from '@mui/material';

import { fCurrency } from 'src/utils/format-number';

import { Image } from 'src/components/image';
import { Label } from 'src/components/label';
import { ColorPreview } from 'src/components/color-utils';

// ----------------------------------------------------------------------

type Props = {
  product: ICheckoutItem;
};

export default function EcommerceOrderItem({ product }: Props) {
  const { name, coverUrl, quantity, size, colors, price } = product;

  return (
    <TableRow>
      <TableCell sx={{ display: 'flex', alignItems: 'center' }}>
        <Image
          src={coverUrl}
          alt={coverUrl}
          sx={{
            width: 80,
            height: 80,
            flexShrink: 0,
            borderRadius: 1.5,
            bgcolor: 'background.neutral',
          }}
        />

        <Stack spacing={0.5} sx={{ p: 2 }}>
          <Typography variant="subtitle2">{name}</Typography>
          <Stack
            direction="row"
            alignItems="center"
            sx={{ typography: 'body2', color: 'text.secondary' }}
          >
            size: <Label sx={{ ml: 0.5 }}> {size} </Label>
            <Divider orientation="vertical" sx={{ mx: 1, height: 16 }} />
            <ColorPreview colors={colors} />
          </Stack>
        </Stack>
      </TableCell>

      <TableCell>{fCurrency(price)}</TableCell>

      <TableCell>{quantity}</TableCell>

      <TableCell sx={{ width: 120, typography: 'subtitle2' }}>
        {fCurrency(price * quantity)}
      </TableCell>
    </TableRow>
  );
}
