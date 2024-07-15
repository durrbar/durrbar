'use client';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { isValidPhoneNumber } from 'react-phone-number-input/input';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { MenuItem, InputAdornment } from '@mui/material';

import { fDate, fDateTime } from 'src/utils/format-time';

import { allLangs, useTranslate } from 'src/locales';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { updateProfileInfo } from 'src/auth/context';

// ----------------------------------------------------------------------

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

// ----------------------------------------------------------------------

export default function AccountPersonalView() {
  const { user, checkUserSession } = useAuthContext();

  const locales = useTranslate();

  const AccountPersonalSchema = zod.object({
    firstName: zod.string().min(1, { message: 'First name is required' }),
    lastName: zod.string().min(1, { message: 'Last name is required' }),
    email: zod.string().min(1, { message: 'Email address is required' }),
    phoneNumber: schemaHelper.phoneNumber({ isValidPhoneNumber }),
    birthday: schemaHelper.date({ message: { required_error: 'Birthday is required' } }),
    gender: zod.string().min(1, { message: 'Gender is required' }),
    locale: zod.string(),
    userName: zod.string(),
  });

  const defaultValues = useMemo(
    () => ({
      firstName: (user?.firstName as string) || '',
      lastName: (user?.lastName as string) || '',
      name: `${user?.firstName as string} ${user?.lastName as string}`,
      email: (user?.email as string) || '',
      phoneNumber: (user?.phoneNumber as string) || '',
      birthday: (fDateTime(user?.birthday) as string) || null,
      gender: (user?.gender as string) || 'Male',
      locale: user?.locale || '',
      userName: user?.userName || '',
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
      const isUserLocale = Boolean(data?.locale);
      data.birthday = fDate(data.birthday, 'YYYY-MM-DD') as string;
      await updateProfileInfo(data);
      if (isUserLocale) {
        locales.onChangeLang(data.locale);
      }
      await checkUserSession?.();
      reset();

      toast.success('Update successfully!');
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Personal
      </Typography>

      <Box
        rowGap={2.5}
        columnGap={2}
        display="grid"
        gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
      >
        <Field.Text name="firstName" label="First Name" />

        <Field.Text name="lastName" label="Last Name" />

        <Field.Text
          name="userName"
          label="Username"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="fontisto:at" />
              </InputAdornment>
            ),
          }}
        />

        <Field.Text name="email" label="Email Address" />

        <Field.Phone name="phoneNumber" label="Phone Number" />

        <Field.DatePicker label="Birthday" name="birthday" />

        <Field.Select native name="gender" label="Gender">
          {GENDER_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Field.Select>

        <Field.Select name="locale" label="Language">
          {allLangs.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Field.Select>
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
    </Form>
  );
}
