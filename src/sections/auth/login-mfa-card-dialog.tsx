import type { DialogProps } from '@mui/material/Dialog';

import { z as zod } from 'zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Alert } from '@mui/material';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogContent from '@mui/material/DialogContent';

import { useRouter, useSearchParams } from 'src/routes/hooks';

import { CONFIG } from 'src/config-global';

import { Form, RHFTextField } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { loginWithMFA } from 'src/auth/context';

// ----------------------------------------------------------------------

interface Props extends DialogProps {
  onClose: VoidFunction;
  isUserMFA: any;
}

export default function LoginMFACardDialog({ onClose, isUserMFA, ...other }: Props) {
  const router = useRouter();

  console.log('mfa l d', isUserMFA);

  const searchParams = useSearchParams();

  const returnTo = searchParams.get('returnTo');

  const redirectPath = returnTo ?? CONFIG?.auth?.redirectPath;

  // const [code, setCode] = useState<string>('');

  const [errorMsg, setErrorMsg] = useState('');

  const { checkUserSession } = useAuthContext();

  const MFASchema = zod.object({
    code: zod.string().min(1, { message: 'OTP is required' }),
  });

  const defaultValues = {
    code: '',
  };

  const methods = useForm({
    resolver: zodResolver(MFASchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await loginWithMFA?.({ code: data?.code });
      await checkUserSession?.();

      router.push(redirectPath);
    } catch (error) {
      console.error(error);
      reset();
      setErrorMsg(typeof error === 'string' ? error : error.message);
    }
  });

  return (
    <Dialog onClose={onClose} {...other}>
      <DialogContent sx={{ overflow: 'unset', my: 4 }}>
        <Form methods={methods} onSubmit={onSubmit}>
          <Stack spacing={2.5}>
            {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}
            <RHFTextField fullWidth name="code" label="TOTP Code" />
            <LoadingButton
              color="inherit"
              sx={{ ml: 'auto' }}
              type="submit"
              variant="contained"
              loading={isSubmitting}
            >
              Submit
            </LoadingButton>
          </Stack>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
