import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Dialog, { DialogProps } from '@mui/material/Dialog';
import LoadingButton from '@mui/lab/LoadingButton';
// components
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { Auth } from 'aws-amplify';
import { CognitoUserSession } from 'amazon-cognito-identity-js';
import { useEffect, useState } from 'react';
import { useAuthContext } from 'src/auth/hooks';
import { Alert } from '@mui/material';
import { useRouter, useSearchParams } from 'src/routes/hooks';
// config
import { PATH_AFTER_LOGIN } from 'src/config-global';

// ----------------------------------------------------------------------

interface Props extends DialogProps {
  onClose: VoidFunction;
  isUserMFA: any;
}

export default function LoginMFACardDialog({ onClose, isUserMFA, ...other }: Props) {
  const router = useRouter();

  console.log('mfa l d', isUserMFA)
  
  const searchParams = useSearchParams();

  const returnTo = searchParams.get('returnTo');
  
  const [ code, setCode ] = useState<string>("");

  const [errorMsg, setErrorMsg] = useState('');

  const { loginWithMFA } = useAuthContext();
  
  const MFASchema = Yup.object().shape({
    code: Yup.string().required('OTP is required'),
  });

  const defaultValues = {
    code: '',
  };

  const methods = useForm({
    resolver: yupResolver(MFASchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {

    try {
      await loginWithMFA?.(isUserMFA, data.code);

      router.push(returnTo || PATH_AFTER_LOGIN);
      } catch (error) {
        console.error(error);
        reset();
        setErrorMsg(typeof error === 'string' ? error : error.message);
      }
  })

  return (
    <>
      <Dialog onClose={onClose} {...other}>
        <DialogContent sx={{ overflow: 'unset', my: 4 }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            <Stack spacing={2.5} >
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
          </FormProvider>
        </DialogContent>
      </Dialog>
    </>
  );
}
