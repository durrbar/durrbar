// @mui
import type { PaperProps } from '@mui/material/Paper';
import type { StackProps } from '@mui/material/Stack';
// types
import type { IAddressItem } from 'src/types/address';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// components
import Label from 'src/components/label';

// ----------------------------------------------------------------------

type Props = PaperProps &
  StackProps & {
    action?: React.ReactNode;
    addressData: IAddressItem;
  };

export default function AddressItem({ addressData, action, sx, ...other }: Props) {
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

          {primary && (
            <Label color="info" sx={{ ml: 1 }}>
              Default
            </Label>
          )}
        </Stack>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {email}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {address}, {city}
          {state && `, ${state}`}&nbsp;-&nbsp;{zip_code}
          <br />
          {country}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {phone}
        </Typography>
      </Stack>

      {action && action}
    </Stack>
  );
}
