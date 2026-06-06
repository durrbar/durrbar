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
      reset();
      setErrorMsg(typeof error === 'string' ? error : error.message);
    }
  });

  const renderForm = (
    <Stack spacing={3}>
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
        loadingIndicator="Verify..."
      >
        Verify
      </LoadingButton>

      <Typography variant="body2" sx={{ textAlign: 'center' }}>
        <Checkbox checked={isCode.value} onChange={isCode.onToggle} />{' '}
        {isCode.value ? 'Use Authenticator Code' : 'Use Recovery Code'}
      </Typography>
    </Stack>
  );

  const renderSMSHead = (
    <>
      <EmailInboxIcon sx={{ mx: 'auto' }} />

      <Stack spacing={1} sx={{ mt: 3, mb: 5, textAlign: 'center', whiteSpace: 'pre-line' }}>
        <Typography variant="h5">Check Saved Codes!</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          If you saved your recovery codes, enter one below to verify your login.
        </Typography>
      </Stack>
    </>
  );

  const renderAuthenticatorHead = (
    <>
      <EmailInboxIcon sx={{ mx: 'auto' }} />

      <Stack spacing={1} sx={{ mt: 3, mb: 5, textAlign: 'center', whiteSpace: 'pre-line' }}>
        <Typography variant="h5">Check Authenticator app!</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {`Enter the 6-digit code from your authenticator app. \nA new code is generated every minute.`}
        </Typography>
      </Stack>
    </>
  );

  return (
    <>
      {isCode.value ? renderAuthenticatorHead : renderSMSHead}

      <Form methods={methods} onSubmit={onSubmit}>
        {renderForm}
      </Form>
    </>
  );
}
