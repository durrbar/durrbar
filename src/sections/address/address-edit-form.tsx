import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState, useCallback, useEffect, useMemo } from 'react';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
// types
import { IAddressItem } from 'src/types/address';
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
import { AddressBook } from 'src/api/API';
// redux
import { useDispatch } from 'src/redux/store';
import { getUserAddressBook } from 'src/redux/slices/user';
//
import { useUser } from '../account/hooks';

// ----------------------------------------------------------------------

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onUpdate: (address: IAddressItem) => void;
  addressId: string;
};

function useInitial(addressId: string) {
  const dispatch = useDispatch();

  const getUserAddressBookCallback = useCallback(() => {
    dispatch(getUserAddressBook(addressId));
  }, [addressId, dispatch]);

  useEffect(() => {
    getUserAddressBookCallback();
  }, [getUserAddressBookCallback]);

  return null;
}

export default function AddressEditForm({ open, onClose, onUpdate, addressId }: Props) {
  const NewAddressSchema = Yup.object().shape({
    name: Yup.string().required('Fullname is required'),
    phoneNumber: Yup.string().required('Phone number is required'),
    address: Yup.string().required('Address is required'),
    city: Yup.string().required('City is required'),
    state: Yup.string().required('State is required'),
    country: Yup.string().required('Country is required'),
    zipCode: Yup.string().required('Zip code is required'),
    // not required
    addressType: Yup.string(),
    primary: Yup.boolean(),
  });

  useInitial(addressId as string);

  const { userAddressBook } = useUser();

  const defaultValues = useMemo(
    () => ({
    name: userAddressBook?.name || '',
    city: userAddressBook?.city || '',
    state: userAddressBook?.state || '',
    address: userAddressBook?.address || '',
    zipCode: userAddressBook?.zipCode || '',
    primary: userAddressBook?.primary || true,
    phoneNumber: userAddressBook?.phoneNumber || '',
    addressType: userAddressBook?.addressType || 'Home',
    country: userAddressBook?.city || '',
  }), [userAddressBook?.address, userAddressBook?.addressType, userAddressBook?.city, userAddressBook?.name, userAddressBook?.phoneNumber, userAddressBook?.primary, userAddressBook?.state, userAddressBook?.zipCode])

  const methods = useForm({
    resolver: yupResolver(NewAddressSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const { name, city, state, address, zipCode, country, addressType, phoneNumber, primary } = data;
    try {
      onUpdate({
        name,
        address,
        city,
        state,
        country,
        zipCode,
        addressType,
        phoneNumber,
        primary,
      });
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
              name="addressType"
              options={[
                { label: 'Home', value: 'Home' },
                { label: 'Office', value: 'Office' },
              ]}
            />

            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
              }}
            >
              <RHFTextField name="name" label="Full Name" />

              <RHFTextField name="phoneNumber" label="Phone Number" />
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

              <RHFTextField name="zipCode" label="Zip/Code" />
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
