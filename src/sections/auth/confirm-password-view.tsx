'use client';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { Button, IconButton, InputAdornment } from '@mui/material';

import { useRouter, useSearchParams } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints, buildApiUrl } from 'src/utils/axios-old';

import { useTranslate } from 'src/locales';
import { PasswordIcon } from 'src/assets/icons';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, RHFTextField } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { confirmPassword } from 'src/auth/context';

import PasskeyVerify from '../_account/security/passkey/account-security-passkey-verify';

// ----------------------------------------------------------------------

export default function ConfirmPasswordView() {
  const { checkUserSession } = useAuthContext();

  const { t } = useTranslate('auth');

  const router = useRouter();

  const password = useBoolean();

  const searchParams = useSearchParams();

  const returnTo = searchParams.get('returnTo');

  const ConfirmPasswordSchema = zod.object({
    password: zod
      .string()
      .min(1, { message: 'Password is required!' })
      .min(6, { message: 'Password must be at least 6 characters!' }),
  });

  const defaultValues = {
    password: '',
  };

  const methods = useForm({
    resolver: zodResolver(ConfirmPasswordSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await confirmPassword?.(data.password);

      await checkUserSession?.();

      router.push(returnTo as string);
    } catch (error) {
      toast.error(typeof error === 'string' ? error : error.message);
    }
  });

  const passkeyConfirmUrl = buildApiUrl(
    endpoints.auth.passkeys.confirm
  );

  const renderForm = (
    <Stack spacing={3} alignItems="center">
      <RHFTextField
        name="password"
        label={t('auth.password.label')}
        type={password.value ? 'text' : 'password'}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={password.onToggle} edge="end">
                <Iconify icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <LoadingButton
        fullWidth
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
      >
        Confirm
      </LoadingButton>

      <Button
        // component={RouterLink}
        // href={paths.auth.login}
        onClick={router.back}
        color="inherit"
        variant="text"
        sx={{
          alignItems: 'center',
          display: 'inline-flex',
        }}
      >
        <Iconify icon="eva:arrow-ios-back-fill" width={16} />
        Return back
      </Button>
    </Stack>
  );

  const renderHead = (
    <>
      <PasswordIcon sx={{ height: 96 }} />

      <Stack spacing={1} sx={{ my: 5 }}>
        <Typography variant="h3">Confirm your password.</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Please enter the password associated with your account.
        </Typography>
      </Stack>
    </>
  );

  const renderPasskey = (
    <div>
      <PasskeyVerify routes={{
        options: { url: `${passkeyConfirmUrl}/options` },
        submit: { url: passkeyConfirmUrl }
      }}
        label="Confirm with passkey"
        loadingLabel="Confirming..."
        separator="Or confirm with password"
      />
    </div>
  );

  return (
    <>
      {renderPasskey}

      <Form methods={methods} onSubmit={onSubmit}>
        {renderHead}

        {renderForm}
      </Form>
    </>
  );
}
