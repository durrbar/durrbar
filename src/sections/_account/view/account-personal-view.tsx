'use client';

import { z as zod } from 'zod';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';

// @mui
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { fDate, fFullDateTime } from 'src/utils/format-time';

import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

// ----------------------------------------------------------------------

export default function AccountPersonalView() {
  const { user, updateProfileInfo } = useAuthContext();

  const AccountPersonalSchema = zod.object({
    first_name: zod.string().min(1, { message: 'First name is required' }),
    last_name: zod.string().min(1, { message: 'Last name is required' }),
    email: zod.string().min(1, { message: 'Email address is required' }),
    phone: zod.string().min(1, { message: 'Phone number is required' }),
    birthday: zod.date({ message: 'Birthday is required' }),
    gender: zod.string().min(1, { message: 'Gender is required' }),
  });

  const defaultValues = useMemo(
    () => ({
      first_name: (user?.first_name as string) || '',
      last_name: (user?.last_name as string) || '',
      name: `${user?.first_name as string} ${user?.last_name as string}`,
      email: (user?.email as string) || '',
      phone: (user?.phone as string) || '',
      birthday: fFullDateTime(user?.birthday) || null,
      gender: (user?.gender as string) || 'Male',
    }),
    [user]
  );

  const methods = useForm({
    resolver: zodResolver(AccountPersonalSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (user) {
      reset(defaultValues);
    }
  }, [defaultValues, reset, user]);
  const onSubmit = handleSubmit(async (data) => {
    try {
      data.birthday = fDate(data.birthday, 'yyyy-MM-dd') as unknown as Date;
      await updateProfileInfo(data);
      reset();
      console.log('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Personal
      </Typography>

      <Box
        rowGap={2.5}
        columnGap={2}
        display="grid"
        gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
      >
        <RHFTextField name="first_name" label="First Name" />

        <RHFTextField name="last_name" label="Last Name" />

        <RHFTextField name="email" label="Email Address" />

        <RHFTextField name="phone" label="Phone Number" />

        <Controller
          name="birthday"
          render={({ field, fieldState: { error } }) => (
            <DatePicker
              label="Birthday"
              slotProps={{
                textField: {
                  helperText: error?.message,
                  error: !!error?.message,
                },
              }}
              {...field}
              value={field.value}
            />
          )}
        />

        <RHFSelect native name="gender" label="Gender">
          {GENDER_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </RHFSelect>
      </Box>

      <LoadingButton
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
        sx={{ my: 3 }}
      >
        Save Changes
      </LoadingButton>
    </FormProvider>
  );
}
