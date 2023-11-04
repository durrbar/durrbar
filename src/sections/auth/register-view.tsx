'use client';

import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
// hooks
import { useBoolean } from 'src/hooks/use-boolean';
// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';
// auth
import { useAuthContext } from 'src/auth/hooks';
// components
import Iconify from 'src/components/iconify';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { useLocales } from 'src/locales';
import { Button, Divider } from '@mui/material';

// ----------------------------------------------------------------------

export default function RegisterView() {
  const { register, loginWithFacebook, loginWithGoogle } = useAuthContext();

  const { t } = useLocales();

  const [errorMsg, setErrorMsg] = useState('');

  const router = useRouter();

  const password = useBoolean();

  const RegisterSchema = Yup.object().shape({
    firstName: Yup.string().required(t('auth.firstName.required')),
    lastName: Yup.string().required(t('auth.lastName.required')),
    email: Yup.string().required(t('auth.email.required')).email(t('auth.email.invalid')),
    password: Yup.string().required(t('auth.password.required')),
  });

  const defaultValues = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  };

  const methods = useForm({
    resolver: yupResolver(RegisterSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await register?.(data.email, data.password, data.firstName, data.lastName);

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
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {renderHead}

      {renderForm}

      {renderOption}

      {renderTerms}
    </FormProvider>
  );
}
