import type { IAddressItem } from 'src/types/address';
import type { PaperProps, StackProps } from '@mui/material';

import { Box, Paper, Stack, Skeleton, Typography } from '@mui/material';

import { Label } from 'src/components/label';

// ----------------------------------------------------------------------
type AddressItemProps = PaperProps &
  StackProps & {
    action?: React.ReactNode;
    addressData: IAddressItem;
  };

export default function AddressItem({ addressData, action, sx, ...other }: AddressItemProps) {
  const { name, email, city, state, address, zip_code, country, address_type, phone, primary } =
    addressData;

  return (
    <Stack
      component={Paper}
      spacing={2}
      alignItems={{ md: 'flex-end' }}
      direction={{ xs: 'column', md: 'row' }}
      sx={{
        position: 'relative',
        ...sx,
      }}
      {...other}
    >
      <Stack flexGrow={1} spacing={1}>
        <Stack direction="row" alignItems="center">
          <Typography variant="subtitle2">
            {name}
            {address_type && (
              <Box component="span" sx={{ ml: 0.5, typography: 'body2', color: 'text.secondary' }}>
                ({address_type})
              </Box>
            )}
          </Typography>

          {!!primary && (
            <Label color="info" sx={{ ml: 1 }}>
              Default
            </Label>
          )}
        </Stack>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {email}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {address}, {city}&nbsp;-&nbsp;{zip_code}
          <br />
          {state && `${state},`}&nbsp;{country}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {phone}
        </Typography>
      </Stack>

      {action && action}
    </Stack>
  );
}

// ----------------------------------------------------------------------
type AddressSkeletonProps = PaperProps & StackProps;

export function AddressSkeleton({ sx, ...other }: AddressSkeletonProps) {
  return (
    <Stack
      component={Paper}
      spacing={2}
      alignItems={{ md: 'flex-end' }}
      direction={{ xs: 'column', md: 'row' }}
      sx={{
        position: 'relative',
        ...sx,
      }}
      {...other}
    >
      <Stack flexGrow={1} spacing={1}>
        <Stack spacing={1}>
          <Skeleton variant="text" sx={{ fontSize: '1rem', height: 16, width: 0.5 }} />
          <Skeleton variant="text" sx={{ fontSize: '1rem', height: 16, width: 0.75 }} />
          <Skeleton variant="text" sx={{ fontSize: '1rem', height: 16 }} />
        </Stack>

        <Skeleton variant="text" sx={{ fontSize: '1rem' }} />

        <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
      </Stack>
    </Stack>
  );
}

// ----------------------------------------------------------------------
type AddressEmptyProps = PaperProps & StackProps;

export function AddressEmpty({ sx, ...other }: AddressEmptyProps) {
  return (
    <Stack
      component={Paper}
      spacing={2}
      alignItems={{ md: 'flex-end' }}
      direction={{ xs: 'column', md: 'row' }}
      sx={{
        position: 'relative',
        ...sx,
      }}
      {...other}
    >
      <Stack flexGrow={1} spacing={1}>
        <Typography variant="h6" sx={{ color: 'text.secondary' }}>
          No Address found. Please add one at first.
        </Typography>
      </Stack>
    </Stack>
  );
}
