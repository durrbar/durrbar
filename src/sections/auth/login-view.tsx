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
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { useRouter, useSearchParams } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints, buildApiUrl } from 'src/utils/axios-old';

import { useTranslate } from 'src/locales';

import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { credentialLogin, loginWithGoogle, loginWithFacebook } from 'src/auth/context';

import PasskeyVerify from '../_account/security/passkey/account-security-passkey-verify';

// ----------------------------------------------------------------------

export default function LoginView() {
  const { checkUserSession } = useAuthContext();

  const router = useRouter();

  const { t } = useTranslate('auth');

  const [errorMsg, setErrorMsg] = useState('');

  const password = useBoolean();

  const searchParams = useSearchParams();
  const returnTo = searchParams.get('returnTo');
  const searchParamsString = returnTo ? new URLSearchParams({ returnTo }).toString() : '';

  const LoginSchema = zod.object({
    email: zod
      .string()
      .min(1, { message: t('auth.email.invalid') })
      .email({ message: 'Email must be a valid email address!' }),
    password: zod
      .string()
      .min(1, { message: t('auth.password.required') })
      .min(6, { message: 'Password must be at least 6 characters!' }),
    remember: zod.boolean(),
  });

  const defaultValues = {
    email: '',
    password: '',
    remember: true,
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
      const res = await credentialLogin?.({
        email: data.email,
        password: data.password,
        remember: data.remember,
      });

      if (res?.requiresTwoFactor) router.push(`${paths.auth.twoFactorChallenge}?${searchParamsString}`);

      await checkUserSession?.();

      router.refresh();
    } catch (error) {
      reset();
      setErrorMsg(typeof error === 'string' ? error : error.message);
    }
  });

  const handleGoogleLogin = async () => {
    try {
      const link = await loginWithGoogle?.();

      router.push(link);
      await checkUserSession?.();
    } catch (error) {
      console.error(error);
      setErrorMsg(typeof error?.data === 'string' ? error?.data : error?.data?.message);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      const link = await loginWithFacebook?.();

      router.push(link);
      await checkUserSession?.();
    } catch (error) {
      console.error(error);
      setErrorMsg(typeof error?.data === 'string' ? error?.data : error?.data?.message);
    }
  };

  const passkeyLoginUrl = buildApiUrl(
    endpoints.auth.passkeys.login
  );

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

      <Field.Text name="email" label={t('auth.email.label')} />

      <Field.Text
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

      <Stack
        direction="row"
        justifyContent="space-between"
        sx={{ display: 'flex', alignItems: 'center' }}
      >
        <Field.Checkbox name="remember" label="Remember me" />

        <Link
          component={RouterLink}
          href={paths.auth.forgotPassword}
          variant="body2"
          color="inherit"
          underline="always"
        >
          {t('auth.forgetPassword.text')}
        </Link>
      </Stack>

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

  const renderPasskey = (
    <div>
      <PasskeyVerify routes={{
        options: { url: `${passkeyLoginUrl}/options` },
        submit: { url: passkeyLoginUrl }
      }} />
    </div>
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
    <>
      {renderHead}

      {renderPasskey}

      <Form methods={methods} onSubmit={onSubmit}>
        {renderForm}
      </Form>

      {renderOption}
    </>
  );
}
