import type { IAddressItem } from 'src/types/address';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { isValidPhoneNumber } from 'react-phone-number-input/input';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import {
  Form,
  Field,
  schemaHelper,
} from 'src/components/hook-form';

// ----------------------------------------------------------------------

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onUpdate: (address: IAddressItem) => void;
  address: IAddressItem;
};

export function AddressEditForm({ open, onClose, onUpdate, address }: Props) {
  const NewAddressSchema = zod.object({
    id: zod.string().uuid(),
    name: zod.string().min(1, { message: 'Fullname is required' }),
    email: zod.string().min(1, { message: 'Email address is requires' }),
    phone: schemaHelper.phoneNumber({ isValidPhoneNumber }),
    address: zod.string().min(1, { message: 'Address is required' }),
    city: zod.string().min(1, { message: 'City is required' }),
    state: zod.string(),
    country: schemaHelper.objectOrNull({ message: { required_error: 'Country is required' } }),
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
      <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>Edit address</DialogTitle>

        <DialogContent dividers>
          <Stack spacing={3}>
            <Field.RadioGroup
              row
              name="address_type"
              options={[
                { label: 'Home', value: 'Home' },
                { label: 'Office', value: 'Office' },
              ]}
            />

            <Field.Text name="name" label="Full Name" />
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
              }}
            >
              <Field.Text name="email" label="Email" />

              <Field.Phone name="phone" label="Phone Number" />
            </Box>

            <Field.Text name="address" label="Address" />

            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(3, 1fr)',
              }}
            >
              <Field.Text name="city" label="Town / City" />

              <Field.Text name="state" label="State" />

              <Field.Text name="zip_code" label="Zip/Code" />
            </Box>

            <Field.CountrySelect name="country" label="Country" />

            <Field.Checkbox name="primary" label="Use this address as default." />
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
      </Form>
    </Dialog>
  );
}
