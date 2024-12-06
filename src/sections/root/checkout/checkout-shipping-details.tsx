import type { PaperProps } from '@mui/material/Paper';
import type { IAddressItem } from 'src/types/address';

import { useEffect } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import Radio from '@mui/material/Radio';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { Skeleton } from '@mui/material';
import Switch from '@mui/material/Switch';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel, { formControlLabelClasses } from '@mui/material/FormControlLabel';

import { varAlpha } from 'src/theme/styles';
import { useGetAddresses } from 'src/actions/user';

import { Iconify } from 'src/components/iconify';

import { useCheckoutContext } from 'src/sections/root/checkout/context';

import { AddressEmpty } from '../../_account/address/account-address-item';

// ----------------------------------------------------------------------
type Props = {
  sameBilling: boolean;
  onChangeSameBilling: VoidFunction;
};

export default function EcommerceCheckoutShippingDetails({
  sameBilling,
  onChangeSameBilling,
}: Props) {
  const { control, setValue } = useFormContext();

  const { addresses, addressesLoading, addressesEmpty } = useGetAddresses();

  const { billingAddress, onCreateBillingAddress, onCreateShippingAddress } = useCheckoutContext();

  useEffect(() => {
    if (sameBilling) {
      onCreateShippingAddress(billingAddress as IAddressItem);
      setValue('shippingAddress', billingAddress);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sameBilling]);

  return (
    <Stack spacing={5}>
      <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block' }}>
        Billing Address
      </Typography>
      <Controller
        name="billingAddress"
        control={control}
        render={({ field }) => (
          <RadioGroup {...field}>
            <Box
              rowGap={2.5}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
            >
              {addressesLoading ? (
                [...Array(4)].map((_, index) => (
                  <Stack
                    key={index}
                    component={Paper}
                    spacing={2}
                    alignItems={{ md: 'flex-end' }}
                    direction={{ xs: 'column', md: 'row' }}
                    sx={{
                      position: 'relative',
                      p: 3,
                      borderRadius: 1,
                      bgcolor: 'inherit',
                      border: 'solid 1px',
                    }}
                  >
                    <Stack flexGrow={1} spacing={1}>
                      <Stack spacing={1}>
                        <Skeleton
                          variant="text"
                          sx={{ fontSize: '1rem', height: 16, width: 0.5 }}
                        />
                        <Skeleton
                          variant="text"
                          sx={{ fontSize: '1rem', height: 16, width: 0.75 }}
                        />
                        <Skeleton variant="text" sx={{ fontSize: '1rem', height: 16 }} />
                      </Stack>
                    </Stack>
                  </Stack>
                ))
              ) : addressesEmpty ? (
                <AddressEmpty
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    bgcolor: 'inherit',
                    border: 'solid 1px',
                  }}
                />
              ) : (
                addresses.map((option) => (
                  <OptionItem
                    key={option.id}
                    option={option}
                    selected={field?.value?.id === option.id}
                    onClick={() => {
                      field.onChange(option);
                      onCreateBillingAddress(option);
                    }}
                  />
                ))
              )}
            </Box>
          </RadioGroup>
        )}
      />

      <Stack
        spacing={3}
        direction={{ xs: 'column', md: 'row' }}
        justifyContent={{ md: 'space-between' }}
        alignItems={{ xs: 'flex-start', md: 'center' }}
      >
        <Typography variant="overline" sx={{ color: 'text.secondary' }}>
          Shipping Address
        </Typography>
        <FormControlLabel
          control={<Switch checked={sameBilling} onClick={onChangeSameBilling} />}
          label="Same as Billing Address"
          labelPlacement="start"
        />
      </Stack>
      <Collapse in={!sameBilling} unmountOnExit>
        <Controller
          name="shippingAddress"
          control={control}
          render={({ field }) => (
            <RadioGroup {...field}>
              <Box
                rowGap={2.5}
                columnGap={2}
                display="grid"
                gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
              >
                {addresses.map((option) => (
                  <OptionItem
                    key={option.id}
                    option={option}
                    selected={field?.value?.id === option.id}
                    onClick={() => {
                      field.onChange(option);
                      onCreateShippingAddress(option);
                    }}
                  />
                ))}
              </Box>
            </RadioGroup>
          )}
        />
      </Collapse>
    </Stack>
  );
}
// ----------------------------------------------------------------------

type OptionItemProps = PaperProps & {
  option: IAddressItem;
  selected: boolean;
};

function OptionItem({ option, selected, ...other }: OptionItemProps) {
  const { primary, address, city, state, zipCode, country, phone } = option;

  const renderLabel = (
    <Stack
      component={Paper}
      spacing={2}
      alignItems={{ md: 'flex-start' }}
      direction={{ xs: 'column', md: 'row' }}
      sx={{
        position: 'relative',
        bgcolor: 'inherit',
      }}
      {...other}
    >
      <Stack direction="row" flexGrow={1} spacing={3}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {address}, {city}&nbsp;-&nbsp;{zipCode}
          <br />
          {state && `${state},`}&nbsp;{country}
          <br />
          {phone}
        </Typography>

        <Stack direction="row" alignItems="center">
          {!!primary && <Iconify icon="solar:star-bold" color="gold" />}
        </Stack>
      </Stack>
    </Stack>
  );

  return (
    <FormControlLabel
      value={JSON.stringify(option)}
      control={
        <Radio
          disableRipple
          checked={selected}
          checkedIcon={<Iconify icon="eva:checkmark-circle-2-fill" />}
          sx={{ mx: 1 }}
        />
      }
      label={renderLabel}
      sx={{
        m: 0,
        py: 3,
        pr: 2,
        borderRadius: 1,
        border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
        ...(selected && {
          boxShadow: (theme) => `0 0 0 2px ${theme.vars.palette.text.primary}`,
        }),
        [`& .${formControlLabelClasses.label}`]: {
          width: 1,
        },
      }}
    />
  );
}
