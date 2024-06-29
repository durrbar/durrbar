import type { IAddressItem } from 'src/types/address';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import LoadingButton from '@mui/lab/LoadingButton';

import { Form, Field } from 'src/components/hook-form';

// ----------------------------------------------------------------------

type Props = {
  onCreate: (address: IAddressItem) => void;
};

export default function AccountAddressNewForm({ onCreate }: Props) {
  const NewAddressSchema = zod.object({
    name: zod.string().min(1, { message: 'Fullname is required' }),
    email: zod
      .string()
      .min(1, { message: 'Email address is requires' })
      .email({ message: 'Email must be a valid email address!' }),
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
    mode: 'onChange',
    resolver: zodResolver(NewAddressSchema),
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
    <Form methods={methods} onSubmit={onSubmit}>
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

          <Field.Text name="phone" label="Phone Number" />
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

        <Field.CountrySelect
          fullWidth
          name="country"
          label="Country"
          placeholder="Choose a country"
        />

        <Field.Checkbox name="primary" label="Use this address as default." />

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
    </Form>
  );
}
