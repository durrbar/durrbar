// @mui
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
// components
import Image from 'src/components/image';
import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import { ColorPreview } from 'src/components/color-utils';
// utils
import { fCurrency } from 'src/utils/format-number';
// types
import { ICheckoutItem } from 'src/types/checkout';
//
import IncrementerButton from '../../_ecommerce/common/incrementer-button';
import { TableCell, TableRow } from '@mui/material';

// ----------------------------------------------------------------------

type Props = {
  product: ICheckoutItem;
};

export default function EcommerceOrderItem({ product }: Props) {
  const { name, coverUrl, quantity, available, size, colors, price } = product;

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
