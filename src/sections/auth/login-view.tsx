'use client';

import { z as zod } from 'zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { Button, Divider } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

// routes
import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';
import { useRouter, useSearchParams } from 'src/routes/hooks';

// hooks
import { useBoolean } from 'src/hooks/use-boolean';

import { useTranslate } from 'src/locales';
// config
import { CONFIG } from 'src/config-global';

// components
import { Iconify } from 'src/components/iconify';
import { Form, RHFTextField } from 'src/components/hook-form';

// auth
import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

export default function LoginView() {
  const { login, loginWithFacebook, loginWithGoogle } = useAuthContext();

  const router = useRouter();

  const { t } = useTranslate();

  const [errorMsg, setErrorMsg] = useState('');

  const searchParams = useSearchParams();

  const returnTo = searchParams.get('returnTo');

  const redirectPath = returnTo ?? CONFIG?.auth?.redirectPath;

  const password = useBoolean();

  const LoginSchema = zod.object({
    email: zod
      .string()
      .min(1, { message: t('auth.email.invalid') })
      .email({ message: 'Email must be a valid email address!' }),
    password: zod
      .string()
      .min(1, { message: t('auth.password.required') })
      .min(6, { message: 'Password must be at least 6 characters!' }),
  });

  const defaultValues = {
    email: '',
    password: '',
  };

  const methods = useForm({
    resolver: zodResolver(LoginSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await login?.(data.email, data.password);

      router.push(redirectPath);
    } catch (error) {
      reset();
      setErrorMsg(typeof error?.data === 'string' ? error?.data : error?.data?.message);
    }
  });

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle?.();
    } catch (error) {
      console.error(error);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      await loginWithFacebook?.();
    } catch (error) {
      console.error(error);
    }
  };

  const renderHead = (
    <Stack spacing={2} sx={{ mb: 5 }}>
      <Typography variant="h4">{t('auth.SignInToDurrbar')}</Typography>

      <Stack direction="row" spacing={0.5}>
        <Typography variant="body2">{t('auth.newUser')}</Typography>

        <Link component={RouterLink} href={paths.auth.register} variant="subtitle2">
          {t('auth.register.button')}
        </Link>
      </Stack>
    </Stack>
  );

  const renderForm = (
    <Stack spacing={3}>
      {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

      <RHFTextField name="email" label={t('auth.email.label')} />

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

      <Link
        component={RouterLink}
        href={paths.auth.forgotPassword}
        variant="body2"
        color="inherit"
        underline="always"
        sx={{ alignSelf: 'flex-end' }}
      >
        {t('auth.forgetPassword.text')}
      </Link>

      <LoadingButton
        fullWidth
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
      >
        {t('auth.login.text')}
      </LoadingButton>
    </Stack>
  );

  const renderOption = (
    <div>
      <Divider
        sx={{
          my: 2.5,
          typography: 'overline',
          color: 'text.disabled',
          '&::before, ::after': {
            borderTopStyle: 'dashed',
          },
        }}
      >
        OR
      </Divider>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button fullWidth color="error" size="large" variant="outlined" onClick={handleGoogleLogin}>
          <Iconify icon="flat-color-icons:google" />
          &nbsp;&nbsp;{t('auth.option.google')}
        </Button>

        <Button
          fullWidth
          color="primary"
          size="large"
          variant="outlined"
          onClick={handleFacebookLogin}
        >
          <Iconify icon="logos:facebook" />
          &nbsp;&nbsp;{t('auth.option.facebook')}
        </Button>
      </Stack>
    </div>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      {renderHead}

      {renderForm}

      {renderOption}
    </Form>
  );
}
