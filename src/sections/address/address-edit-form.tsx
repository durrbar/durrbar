// types
import type { IAddressItem } from 'src/types/address';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

// assets
import { countries } from 'src/assets/data';

// components
import Iconify from 'src/components/iconify';
import FormProvider, {
  RHFCheckbox,
  RHFTextField,
  RHFRadioGroup,
  RHFAutocomplete,
} from 'src/components/hook-form';

// ----------------------------------------------------------------------

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onUpdate: (address: IAddressItem) => void;
  address: IAddressItem;
};

export default function AddressEditForm({ open, onClose, onUpdate, address }: Props) {
  const NewAddressSchema = zod.object({
    id: zod.string().uuid(),
    name: zod.string().min(1, { message: 'Fullname is required' }),
    email: zod.string().min(1, { message: 'Email address is requires' }),
    phone: zod.string().min(1, { message: 'Phone number is required' }),
    address: zod.string().min(1, { message: 'Address is required' }),
    city: zod.string().min(1, { message: 'City is required' }),
    state: zod.string(),
    country: zod.string().min(1, { message: 'Country is required' }),
    zip_code: zod.string().min(1, { message: 'Zip code is required' }),
    // not required
    address_type: zod.string(),
    primary: zod.boolean(),
  });

  const defaultValues = useMemo(
    () => ({
      id: address?.id || '',
      name: address?.name || '',
      email: address?.email || '',
      city: address?.city || '',
      state: address?.state || '',
      address: address?.address || '',
      zip_code: address?.zip_code || '',
      primary: address?.primary || false,
      phone: address?.phone || '',
      address_type: address?.address_type || 'Home',
      country: address?.country || '',
    }),
    [address]
  );

  const methods = useForm({
    mode: 'onChange',
    resolver: zodResolver(NewAddressSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (address) {
      reset(defaultValues);
    }
  }, [address, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    // const {
    //   id,
    //   name,
    //   email,
    //   city,
    //   state,
    //   address,
    //   zip_code,
    //   country,
    //   address_type,
    //   phone,
    //   primary,
    // } = data;
    try {
      onUpdate(data);
      onClose();
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <DialogTitle>Edit address</DialogTitle>

        <DialogContent dividers>
          <Stack spacing={3}>
            <RHFRadioGroup
              row
              name="address_type"
              options={[
                { label: 'Home', value: 'Home' },
                { label: 'Office', value: 'Office' },
              ]}
            />

            <RHFTextField name="name" label="Full Name" />
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
              }}
            >
              <RHFTextField name="email" label="Email" />

              <RHFTextField name="phone" label="Phone Number" />
            </Box>

            <RHFTextField name="address" label="Address" />

            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(3, 1fr)',
              }}
            >
              <RHFTextField name="city" label="Town / City" />

              <RHFTextField name="state" label="State" />

              <RHFTextField name="zip_code" label="Zip/Code" />
            </Box>

            <RHFAutocomplete
              name="country"
              label="Country"
              options={countries.map((country) => country.label)}
              getOptionLabel={(option) => option}
              renderOption={(props, option) => {
                const { code, label, phone } = countries.filter(
                  (country) => country.label === option
                )[0];

                if (!label) {
                  return null;
                }

                return (
                  <li {...props} key={label}>
                    <Iconify
                      key={label}
                      icon={`circle-flags:${code.toLowerCase()}`}
                      width={28}
                      sx={{ mr: 1 }}
                    />
                    {label} ({code}) +{phone}
                  </li>
                );
              }}
            />

            <RHFCheckbox name="primary" label="Use this address as default." />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>

          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            Save Address
          </LoadingButton>
        </DialogActions>
      </FormProvider>
    </Dialog>
  );
}
