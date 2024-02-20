import { Box, Paper, PaperProps, Stack, StackProps, Typography } from '@mui/material';
import Label from 'src/components/label';
import { IAddressItem } from 'src/types/address';

// ----------------------------------------------------------------------
type AddressItemProps = PaperProps &
  StackProps & {
    action?: React.ReactNode;
    addressData: IAddressItem;
  };

export default function AddressItem({ addressData, action, sx, ...other }: AddressItemProps) {
  const { name, city, state, address, zip_code, country, addressType, phone, primary } =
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
            {addressType && (
              <Box component="span" sx={{ ml: 0.5, typography: 'body2', color: 'text.secondary' }}>
                ({addressType})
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
