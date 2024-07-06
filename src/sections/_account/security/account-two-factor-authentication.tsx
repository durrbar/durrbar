'use client';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

// import { useBoolean } from 'src/hooks/use-boolean';

import { alpha } from '@mui/material/styles';

import { Form } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { changePassword } from 'src/auth/context/actions';

// ----------------------------------------------------------------------

// const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

// ----------------------------------------------------------------------

export default function AccountTwoFactorAuthentication() {
  // const passwordShow = useBoolean();

  const { user } = useAuthContext();

  const AccountPersonalSchema = zod.object({
    current_password: zod.string().min(1, { message: 'Current password is required' }),
    password: zod.string().min(1, { message: 'New password is required' }),
    password_confirmation: zod.string().min(1, { message: 'Confirm password is required' }),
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
      await new Promise((resolve) => setTimeout(resolve, 500));
      await changePassword(data?.current_password, data?.password, data?.password_confirmation);
      reset();
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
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
    </Form>
  );
}
