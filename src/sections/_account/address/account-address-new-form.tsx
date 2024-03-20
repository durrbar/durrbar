import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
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

// ----------------------------------------------------------------------

type Props = {
  onCreate: (address: IAddressItem) => void;
};

export default function AccountAddressNewForm({ onCreate }: Props) {
  const NewAddressSchema = Yup.object().shape({
    name: Yup.string().required('Fullname is required'),
    email: Yup.string().required('Email address is requires'),
    phone: Yup.string().required('Phone number is required'),
    address: Yup.string().required('Address is required'),
    city: Yup.string().required('City is required'),
    state: Yup.string(),
    country: Yup.string().required('Country is required'),
    zip_code: Yup.string().required('Zip code is required'),
    // not required
    address_type: Yup.string(),
    primary: Yup.boolean(),
  });

  const defaultValues = {
    name: '',
    email: '',
    city: '',
    state: '',
    address: '',
    zip_code: '',
    primary: false,
    phone: '',
    address_type: 'Home',
    country: '',
  };

  const methods = useForm({
    resolver: yupResolver(NewAddressSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const { name, email, city, state, address, zip_code, country, address_type, phone, primary } =
      data;
    try {
      onCreate({
        name,
        email,
        address,
        city,
        state,
        country,
        zip_code,
        address_type,
        phone,
        primary,
      });
      reset();
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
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

        <LoadingButton
          type="submit"
          color="inherit"
          size="large"
          variant="contained"
          sx={{ alignSelf: 'flex-end' }}
          loading={isSubmitting}
        >
          Save
        </LoadingButton>
      </Stack>
    </FormProvider>
  );
}
