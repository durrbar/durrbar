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

import { paths } from 'src/routes/paths-old';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { useTranslate } from 'src/locales';

import { Iconify } from 'src/components/iconify';
import { Form, RHFTextField } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { registerUser, loginWithGoogle, loginWithFacebook } from 'src/auth/context';

// ----------------------------------------------------------------------

export default function RegisterView() {
  const { checkUserSession } = useAuthContext();

  const { t } = useTranslate('auth');

  const [errorMsg, setErrorMsg] = useState('');

  const router = useRouter();

  const password = useBoolean();

  const RegisterSchema = zod.object({
    firstName: zod.string().min(1, { message: t('auth.firstName.required') }),
    lastName: zod.string().min(1, { message: t('auth.lastName.required') }),
    email: zod
      .string()
      .min(1, { message: t('auth.email.required') })
      .email({ message: t('auth.email.invalid') }),
    password: zod
      .string()
      .min(1, { message: t('auth.password.required') })
      .min(6, { message: 'Password must be at least 6 characters!' }),
  });

  const defaultValues = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  };

  const methods = useForm({
    resolver: zodResolver(RegisterSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await registerUser?.({
        email: data.email,
        password: data.password,
        password_confirmation: data.password,
        first_name: data.firstName,
        last_name: data.lastName,
        name: `${data.firstName} ${data.lastName}`,
      });
      await checkUserSession?.();

      const searchParams = new URLSearchParams({ email: data.email }).toString();

      const href = `${paths.auth.verify}?${searchParams}`;

      router.push(href);
    } catch (error) {
      console.error(error);
      reset();
      setErrorMsg(typeof error === 'string' ? error : error.message);
    }
  });

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle?.();
      await checkUserSession?.();
    } catch (error) {
      console.error(error);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      await loginWithFacebook?.();
      await checkUserSession?.();
    } catch (error) {
      console.error(error);
    }
  };

  const renderHead = (
    <Stack spacing={2} sx={{ mb: 5, position: 'relative' }}>
      <Typography variant="h4">{t('auth.getStarted')}</Typography>

      <Stack direction="row" spacing={0.5}>
        <Typography variant="body2"> {t('auth.haveAccount')} </Typography>

        <Link href={paths.auth.login} component={RouterLink} variant="subtitle2">
          {t('auth.login.button')}
        </Link>
      </Stack>
    </Stack>
  );

  const renderTerms = (
    <Typography
      component="div"
      sx={{ color: 'text.secondary', mt: 2.5, typography: 'caption', textAlign: 'center' }}
    >
      {t('auth.By_signing_up_I_agree_to')}
      <Link href={paths.TermsNConditions} underline="always" color="text.primary">
        Terms of Service
      </Link>
      {t('auth.and')}
      <Link href={paths.privacyPolicy} underline="always" color="text.primary">
        Privacy Policy
      </Link>
      .
    </Typography>
  );

  const renderForm = (
    <Stack spacing={2.5}>
      {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <RHFTextField name="firstName" label={t('auth.firstName.label')} />
        <RHFTextField name="lastName" label={t('auth.lastName.label')} />
      </Stack>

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

      <LoadingButton
        fullWidth
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
      >
        {t('auth.register.button')}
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

      {renderTerms}
    </Form>
  );
}
