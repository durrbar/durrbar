'use client';

import { useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';

// import { useBoolean } from 'src/hooks/use-boolean';

import useSWR from 'swr';

import { paths } from 'src/routes/paths-old';
import { useRouter } from 'src/routes/hooks';

import { fetcher, endpoints } from 'src/utils/axios-old';

import { useTranslate } from 'src/locales';
import { varAlpha } from 'src/theme/styles';

import { toast } from 'src/components/snackbar';

import { useAuthContext } from 'src/auth/hooks';
import { enableMFA, disableMFA, regenerateRecoveryCodes } from 'src/auth/context';

// ----------------------------------------------------------------------

export default function AccountTwoFactorAuthentication() {
  const router = useRouter();

  // const passwordShow = useBoolean();

  const { checkUserSession, user } = useAuthContext();

  const searchParams = new URLSearchParams({ returnTo: window.location.pathname }).toString();

  const { t } = useTranslate('auth');

  const url = endpoints.user.twoFactorQrCode;
  const twoFactorRecoveryCodesURL = endpoints.user.twoFactorRecoveryCodes;

  const {
    data: recoveryCodesData,
    isLoading: isLoadingRC,
    mutate,
    error: rcError
  } = useSWR<string[]>(twoFactorRecoveryCodesURL, fetcher);

  const { data: qrCodeData, isLoading: isLoadingQR } = useSWR(url, fetcher);

  if (rcError?.message === "Password confirmation required.") router.push(`${paths.auth.confirmPassword}?${searchParams}`);

  const handleEnable = useCallback(async () => {
    try {
      await enableMFA();
      checkUserSession?.();
      toast.success('2FA enabled successfully!');
    } catch (error) {
      if (error?.message === 'Password confirmation required.') {
        const href = `${paths.auth.confirmPassword}?${searchParams}`;

        router.push(href);
      } else {
        toast.error(error?.message);
      }
    }
  }, [checkUserSession, router, searchParams]);

  const handleDisable = useCallback(async () => {
    try {
      await disableMFA();
      checkUserSession?.();
      toast.success('2FA disabled successfully!');
    } catch (error) {
      if (error?.message === 'Password confirmation required.') {
        const href = `${paths.auth.confirmPassword}?${searchParams}`;

        router.push(href);
      } else {
        toast.error(error?.message);
      }
    }
  }, [checkUserSession, router, searchParams]);

  const handleRegenerateCodes = useCallback(async () => {
    try {
      await regenerateRecoveryCodes();
      mutate();
      checkUserSession?.();
      toast.success('Codes regenerate successfully!');
    } catch (error) {
      if (error?.message === 'Password confirmation required.') {
        const href = `${paths.auth.confirmPassword}?${searchParams}`;

        router.push(href);
      } else {
        toast.error(error?.message);
      }
    }
  }, [checkUserSession, mutate, router, searchParams]);

  const renderEnabled = (
    <div>
      <Stack
        spacing={2}
        sx={{
          p: 3,
          mb: 2.5,
          borderRadius: 1,
          border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
        }}
      >
        <Typography variant="h3">You have enabled two factor authentication.</Typography>

        <Typography variant="body1">
          When two factor authentication is enabled, you will be prompted for a secure, random
          token during authentication. You may retrieve this token from your phone&apos;s Google
          Authenticator application.
        </Typography>

        <Typography variant="body1">
          Two factor authentication is now enabled. Scan the following QR code using your
          phone&apos;s authenticator application or enter the setup key.
        </Typography>

        {
          // eslint-disable-next-line react/no-danger
          !isLoadingQR && qrCodeData && qrCodeData?.svg && (<div dangerouslySetInnerHTML={{ __html: qrCodeData?.svg }} />)
        }

        <Typography variant="body1">
          Store these recovery codes in a secure password manager. They can be used to recover
          access to your account if your two factor authentication device is lost.
        </Typography>

        <Stack
          alignItems="baseline"
          sx={{
            p: 3,
            borderRadius: 1,
            bgcolor: 'background.neutral',
          }}
        >
          {isLoadingRC && [Array(8)].map((_, index) => <Skeleton key={index} />)}

          {!!recoveryCodesData &&
            recoveryCodesData.map((item, index) => (
              <Typography key={index} variant="body2">
                {item}
              </Typography>
            ))}
        </Stack>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button
          fullWidth
          size="large"
          color="primary"
          variant="contained"
          onClick={handleRegenerateCodes}
        >
          {t('auth.2fa.Regenerete Recovery Codes')}
        </Button>

        <Button fullWidth size="large" color="error" variant="contained" onClick={handleDisable}>
          {t('auth.2fa.Disable')}
        </Button>
      </Stack>
    </div>
  );

  const renderDisabled = (
    <>
      <Stack
        spacing={3}
        sx={{
          p: 3,
          mb: 2.5,
          borderRadius: 1,
          border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
        }}
      >
        {!user?.has2FA && 'Two Factor Authentication is not enabled!'}
      </Stack>

      <Button
        color="primary"
        size="large"
        type="submit"
        variant="contained"
        onClick={handleEnable}
        sx={{ width: 0.5 }}
      >
        {t('auth.2fa.Enable')}
      </Button>
    </>
  );

  return user?.has2FA ? renderEnabled : renderDisabled;
}
