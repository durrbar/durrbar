'use client';

import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import Iconify from 'src/components/iconify';
import { useBoolean } from 'src/hooks/use-boolean';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';
import { useAuthContext } from 'src/auth/hooks';
import { useEffect, useMemo } from 'react';
import { alpha } from '@mui/system';
import Label from 'src/components/label';

// ----------------------------------------------------------------------

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

// ----------------------------------------------------------------------

export default function AccountTwoFactorAuthentication() {
  const passwordShow = useBoolean();

  const { user, changePassword } = useAuthContext();

  const AccountPersonalSchema = Yup.object().shape({
    current_password: Yup.string().required('Current password is required'),
    password: Yup.string().required('New password is required'),
    password_confirmation: Yup.string().required('Confirm password is required'),
  });

  const defaultValues = useMemo(
    () => ({
      current_password: '',
      password: '',
      password_confirmation: '',
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(AccountPersonalSchema),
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
      await new Promise((resolve) => setTimeout(resolve, 500));
      await changePassword(data?.current_password, data?.password, data?.password_confirmation);
      reset();
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Stack spacing={3} sx={{ mb: 2.5 }}>
        <Typography variant="h5">Two Factor Authentication</Typography>

        <Box
          gap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
        >
          <Stack
            spacing={3}
            sx={{
              p: 3,
              pr: 1,
              borderRadius: 2,
              border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
            }}
          >
            {
              //
            }
          </Stack>
        </Box>
      </Stack>

      <LoadingButton
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
      >
        Save Changes
      </LoadingButton>
    </FormProvider>
  );
}
