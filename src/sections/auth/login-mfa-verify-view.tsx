'use client';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useState, useCallback } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Link from '@mui/material/Link';
import { Alert } from '@mui/material';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

// import { paths } from 'src/routes/paths';
// import { RouterLink } from 'src/routes/components';
import { useRouter, useSearchParams } from 'src/routes/hooks';

import { useCountdownSeconds } from 'src/hooks/use-countdown';

// import { EmailInboxIcon } from 'src/assets/icons';
import { CONFIG } from 'src/config-global';

// import { Iconify } from 'src/components/iconify';
import { Form, RHFCode } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { loginWithMFA } from 'src/auth/context';

// ----------------------------------------------------------------------

export default function LoginMFAVerifyView() {
  const router = useRouter();

  const { checkUserSession } = useAuthContext();

  const [errorMsg, setErrorMsg] = useState('');

  const searchParams = useSearchParams();

  const returnTo = searchParams.get('returnTo');

  const redirectPath = returnTo ?? CONFIG?.auth?.redirectPath;

  const { countdown, counting, startCountdown } = useCountdownSeconds(60);

  const VerifySchemaSchema = zod.object({
    code: zod
      .string()
      .min(1, { message: 'Code is required!' })
      .min(6, { message: 'Code must be at least 6 characters!' }),
  });

  const defaultValues = {
    code: '',
  };

  const methods = useForm({
    mode: 'onChange',
    resolver: zodResolver(VerifySchemaSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await loginWithMFA?.(data?.code);
      await checkUserSession?.();

      router.push(redirectPath);
    } catch (error) {
      console.error(error);
      reset();
      setErrorMsg(typeof error === 'string' ? error : error.message);
    }
  });

  const handleResendCode = useCallback(async () => {
    try {
      startCountdown();
      //   await resendCodeRegister?.(values.email);
    } catch (error) {
      console.error(error);
    }
  }, [startCountdown]);

  const renderForm = (
    <Stack spacing={3} alignItems="center">
      {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

      <RHFCode name="code" />

      <LoadingButton
        fullWidth
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
      >
        Verify
      </LoadingButton>

      <Typography variant="body2">
        {`Don’t have a code? `}
        <Link
          variant="subtitle2"
          onClick={handleResendCode}
          sx={{
            cursor: 'pointer',
            ...(counting && {
              color: 'text.disabled',
              pointerEvents: 'none',
            }),
          }}
        >
          Resend code {counting && `(${countdown}s)`}
        </Link>
      </Typography>

      {/* <Link
        component={RouterLink}
        href={paths.auth.login}
        color="inherit"
        variant="subtitle2"
        sx={{
          alignItems: 'center',
          display: 'inline-flex',
        }}
      >
        <Iconify icon="eva:arrow-ios-back-fill" width={16} />
        Return to sign in
      </Link> */}
    </Stack>
  );

  /*

  const renderSMSHead = (
    <>
      <EmailInboxIcon sx={{ height: 96 }} />

      <Stack spacing={1} sx={{ my: 5 }}>
        <Typography variant="h3">Please check your Message App!</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          We sent a 6-digit confirmation code to your number, please enter the code in below box to
          verify your login.
        </Typography>
      </Stack>
    </>
  );

  const renderAuthenticatorHead = (
    <>
      <EmailInboxIcon sx={{ height: 96 }} />

      <Stack spacing={1} sx={{ my: 5 }}>
        <Typography variant="h3">Please check your Authenticator app!</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Every minute a new 6-digit confirmation code is generating, please enter the code in below
          box to verify your login.
        </Typography>
      </Stack>
    </>
  );

  const renderDefault = (
    <Link
      component={RouterLink}
      href={paths.auth.login}
      color="inherit"
      variant="subtitle2"
      sx={{
        alignItems: 'center',
        display: 'inline-flex',
      }}
    >
      <Iconify icon="eva:arrow-ios-back-fill" width={16} />
      Return to sign in
    </Link>
  );

  */

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      {renderForm}
    </Form>
  );
}
