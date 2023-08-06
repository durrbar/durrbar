'use client';

import * as Yup from 'yup';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
// auth
import { useAuthContext } from 'src/auth/hooks';
// routes
import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { useRouter, useSearchParams } from 'src/routes/hooks';
// hooks
import { useCountdownSeconds } from 'src/hooks/use-countdown';
// assets
import { EmailInboxIcon } from 'src/assets/icons';
// components
import Iconify from 'src/components/iconify';
import FormProvider, { RHFCode } from 'src/components/hook-form';
// config
import { PATH_AFTER_LOGIN } from 'src/config-global';
import { Alert, FormControl, FormControlLabel, Radio, RadioGroup } from '@mui/material';
import { CognitoUserSession } from 'amazon-cognito-identity-js';

// ----------------------------------------------------------------------

export default function LoginMFAVerifyView() {

  const router = useRouter();

  const { loginWithMFA, isUserMFA } = useAuthContext();

  const [errorMsg, setErrorMsg] = useState('');
  
  const [value, setValue] = useState<"SMS_MFA" | "SOFTWARE_TOKEN_MFA" | null | undefined>();

  const [mfaTypeSellect, setMfaTypeSellect] = useState('');

  useEffect(() => {
    setMfaTypeSellect(isUserMFA?.challengeName as string)
  }, [isUserMFA]);

  useEffect(() => {
    if (mfaTypeSellect === "SMS_MFA") {
      setValue("SMS_MFA");
    }
    if (mfaTypeSellect === "SOFTWARE_TOKEN_MFA") {
      setValue("SOFTWARE_TOKEN_MFA");
    }
  }, [mfaTypeSellect]);

  const searchParams = useSearchParams();

  const returnTo = searchParams.get('returnTo');

  const { countdown, counting, startCountdown } = useCountdownSeconds(60);

  const VerifySchemaSchema = Yup.object().shape({
    code: Yup.string().min(6, 'Code must be at least 6 characters').required('Code is required'),
  });

  const defaultValues = {
    code: '',
  };

  const methods = useForm({
    mode: 'onChange',
    resolver: yupResolver(VerifySchemaSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
        await loginWithMFA?.(isUserMFA, data.code, value);

        router.push(returnTo || PATH_AFTER_LOGIN);
    } catch (error) {
        console.error(error);
        reset();
        setErrorMsg(typeof error === 'string' ? error : error.message );
    }
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {

    const mfaType = (event.target as HTMLInputElement).value;

    if (mfaType === "SMS_MFA") {
      try {
        const resData = isUserMFA.sendMFASelectionAnswer("SMS_MFA", {
          onFailure: (error: Error) => {
            console.error('err', error);
            setErrorMsg(typeof error === 'string' ? error : error.message);
          },
          mfaRequired: (mfaTypeS: string) => {
            // Auth.confirmSignIn with SMS code
            console.log('mfaRequired', mfaType);
            setMfaTypeSellect(mfaType);
            // loginWithMFA?.(isUserMFA, data.code, "SMS_MFA");
          },
          onSuccess: (session: CognitoUserSession) => {
            console.log('session', session)
          }
        });
    
        console.log('resData', resData)
      } catch (error) {
        console.error('err', error);
        setErrorMsg(typeof error === 'string' ? error : error.message);
      }
    } 
    else if (mfaType === "SOFTWARE_TOKEN_MFA") {
      setMfaTypeSellect(mfaType);
    }
  }

  const handleMfaSelect = handleSubmit(async (data) => {
    try {
      const resData = isUserMFA.sendMFASelectionAnswer("SOFTWARE_TOKEN_MFA", {
        onFailure: (error: Error) => {
          console.error('err', error);
          setErrorMsg(typeof error === 'string' ? error : error.message);
        },
        totpRequired: () => {
          // Auth.confirmSignIn with TOTP code
          console.log('totpRequired');
          console.log('code', data.code)
  
          loginWithMFA?.(isUserMFA, data.code, "SOFTWARE_TOKEN_MFA");
        },
        onSuccess: (session: CognitoUserSession) => {
          console.log('session', session)
        }
      });
  
      console.log('resData', resData)
    } catch (error) {
      console.error('err', error);
      setErrorMsg(typeof error === 'string' ? error : error.message);
    }
  })

  const handleResendCode = useCallback(async () => {
    try {
      startCountdown();
    //   await resendCodeRegister?.(values.email);
    } catch (error) {
      console.error(error);
    }
  }, [startCountdown]);

  const renderSelect = (
    <Stack spacing={3} sx={{ my: 2 }} alignItems="center">
      <FormControl component="fieldset">
        <RadioGroup row value={mfaTypeSellect} onChange={handleChange}>
          <FormControlLabel
            value={"SMS_MFA"}
            control={<Radio size="medium" color="error" />}
            label={"SMS"}
            sx={{ textTransform: 'capitalize' }}
          />
          <FormControlLabel
            value={"SOFTWARE_TOKEN_MFA"}
            control={<Radio size="medium" color="error" />}
            label={"Authenticator"}
            sx={{ textTransform: 'capitalize' }}
            />
          </RadioGroup>
        </FormControl>
    </Stack>
  );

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

  const renderSMSHead = (
    <>
      <EmailInboxIcon sx={{ height: 96 }} />

      <Stack spacing={1} sx={{ my: 5 }}>
        <Typography variant="h3">Please check your Message App!</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          We sent a 6-digit confirmation code to your number, please enter the code in below
          box to verify your login.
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

  return (
    <>
    {isUserMFA && !(mfaTypeSellect === 'SELECT_MFA_TYPE') && (
    <FormProvider methods={methods} onSubmit={(isUserMFA?.challengeName === 'SELECT_MFA_TYPE' && mfaTypeSellect === 'SOFTWARE_TOKEN_MFA') ? handleMfaSelect : onSubmit}>
      {isUserMFA ? (mfaTypeSellect === 'SMS_MFA') ? renderSMSHead : renderAuthenticatorHead : renderDefault}

      {!!isUserMFA && renderForm}
    </FormProvider>)}
    {isUserMFA && isUserMFA.challengeName === 'SELECT_MFA_TYPE' && renderSelect}
    </>
  );
}