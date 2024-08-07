'use client';

import { z as zod } from 'zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Stack from '@mui/material/Stack';
import { Alert, Checkbox } from '@mui/material';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { useRouter, useSearchParams } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { CONFIG } from 'src/config-global';
import { EmailInboxIcon } from 'src/assets/icons';

import { Form, Field } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { csrf, loginWithMFA } from 'src/auth/context';

// ----------------------------------------------------------------------

export default function LoginMFAVerifyView() {
  const router = useRouter();

  const isCode = useBoolean(true);

  const { checkUserSession } = useAuthContext();

  const [errorMsg, setErrorMsg] = useState('');

  const searchParams = useSearchParams();

  const returnTo = searchParams.get('returnTo');

  const redirectPath = returnTo ?? CONFIG?.auth?.redirectPath;

  const VerifyRecoverySchema = zod.object({
    recovery_code: zod
      .string()
      .min(1, { message: 'Code is required!' })
      .min(6, { message: 'Code must be at least 6 characters!' })
      .optional(),
  });

  const VerifyCodeSchema = zod.object({
    code: zod
      .string()
      .min(1, { message: 'Code is required!' })
      .min(6, { message: 'Code must be at least 6 characters!' })
      .optional(),
  });

  const defaultValues = {
    code: '',
    recovery_code: '',
  };

  const methods = useForm({
    mode: 'onChange',
    resolver: zodResolver(isCode.value ? VerifyCodeSchema : VerifyRecoverySchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await csrf();
      if (isCode.value) {
        await loginWithMFA?.({ code: data.code });
      } else {
        await loginWithMFA?.({ recovery_code: data.recovery_code });
      }
      await checkUserSession?.();

      router.push(redirectPath);
    } catch (error) {
      console.error(error);
      reset();
      setErrorMsg(typeof error === 'string' ? error : error.message);
    }
  });

  const renderForm = (
    <Stack spacing={3} alignItems="center" minWidth="380px">
      {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

      {isCode.value ? (
        <Field.Code name="code" />
      ) : (
        <Field.Text name="recovery_code" label="Recovery Code" />
      )}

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
        <Checkbox checked={isCode.value} onChange={isCode.onToggle} />{' '}
        {isCode.value ? 'Use Authenticator Code' : 'Use Recovery Code'}
      </Typography>
    </Stack>
  );

  const renderSMSHead = (
    <>
      <EmailInboxIcon sx={{ height: 96 }} />

      <Stack spacing={1} sx={{ my: 5 }}>
        <Typography variant="h3">Please check your Saved Codes!</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          You may saved recovery codes, please enter one of the code in below box to verify your
          login.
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

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      {isCode.value ? renderAuthenticatorHead : renderSMSHead}
      {renderForm}
    </Form>
  );
}
