import type { Theme, SxProps } from '@mui/material/styles';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { fAdd } from 'src/utils/format-time';
import { fCurrency } from 'src/utils/format-number';

import { Image } from 'src/components/image';
// import TextMaxLine from 'src/components/text-max-line';

import type { IProductItem } from 'src/types/product';

import { varAlpha } from 'src/theme/styles';

import { ProductCountdownBlock } from '../../common/product-countdown-block';

// ----------------------------------------------------------------------

type Props = {
  product: IProductItem;
  color?: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
  sx?: SxProps<Theme>;
};

export function EcommerceProductItemCountDown({ product, color = 'primary', sx }: Props) {
  const theme = useTheme();

  return (
    <Link
      component={RouterLink}
      href={paths.eCommerce.product.details(product?.id)}
      color="inherit"
      underline="none"
    >
      <Stack
        spacing={3}
        sx={{
          p: 3,
          borderRadius: 2,
          color: `${color}.darker`,
          bgcolor: `${color}.lighter`,
          transition: theme.transitions.create('background-color', {
            easing: theme.transitions.easing.easeIn,
            duration: theme.transitions.duration.shortest,
          }),
          '&:hover': {
            bgcolor: `${color}.light`,
          },
          ...sx,
        }}
      >
        <Image
          src={product.coverUrl}
          alt={product.coverUrl}
          sx={{
            filter: `drop-shadow(20px 20px 24px ${varAlpha(theme.vars.palette.common.blackChannel, 0.16)})`,
            borderRadius: 1.5,
          }}
        />

        <Stack spacing={1} sx={{ textAlign: 'center' }}>
          <Typography variant="subtitle2" sx={{ opacity: 0.72 }}>
            {product.name}
          </Typography>

          <Typography variant="h5">{`From ${fCurrency(product.price)}`}</Typography>
        </Stack>

        <ProductCountdownBlock expired={new Date(fAdd({ days: 1, hours: 8 }))} />
      </Stack>
    </Link>
  );
}
