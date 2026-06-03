'use client';

import { useState, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';

// import { useBoolean } from 'src/hooks/use-boolean';

import useSWR from 'swr';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { fetcher, endpoints } from 'src/utils/axios-old';

import { useTranslate } from 'src/locales';
import { varAlpha } from 'src/theme/styles';

import { toast } from 'src/components/snackbar';

import { useAuthContext } from 'src/auth/hooks';
import { enableMFA, disableMFA, regenerateRecoveryCodes } from 'src/auth/context';

import TwoFactorManage from './two-factor/two-factor-manage';
import TwoFactorSetupModal from './two-factor/two-factor-setup-modal';

// ----------------------------------------------------------------------

export default function AccountTwoFactorAuthentication() {
  const router = useRouter();

  // const passwordShow = useBoolean();
  const [setupModalOpen, setSetupModalOpen] = useState(false);
  const [setupErrors, setSetupErrors] = useState<string[]>([]);

  const { checkUserSession, user } = useAuthContext();

  const searchParams = new URLSearchParams({ returnTo: window.location.pathname }).toString();

  const { t } = useTranslate('auth');

  const url = endpoints.user.twoFactorQrCode;
  const twoFactorRecoveryCodesURL = endpoints.user.twoFactorRecoveryCodes;

  const {
    data: recoveryCodesData,
    isLoading: isLoadingRC,
    mutate,
    error: rcError,
  } = useSWR<string[]>(twoFactorRecoveryCodesURL, fetcher);

  const { data: qrCodeData, isLoading: isLoadingQR, mutate: mutateQrCode } = useSWR(url, fetcher);

  if (rcError?.message === 'Password confirmation required.')
    router.push(`${paths.auth.confirmPassword}?${searchParams}`);

  const handleEnable = useCallback(async () => {
    try {
      await enableMFA();
      await mutateQrCode();
      setSetupErrors([]);
    } catch (error) {
      if (error?.message === 'Password confirmation required.') {
        const href = `${paths.auth.confirmPassword}?${searchParams}`;

        router.push(href);
      } else {
        setSetupErrors([error?.message || 'Unable to prepare two factor authentication setup.']);
        toast.error(error?.message);
      }
    }
  }, [mutateQrCode, router, searchParams]);

  const handleCloseSetupModal = useCallback(() => {
    setSetupModalOpen(false);
    setSetupErrors([]);
    checkUserSession?.();
    mutate();
  }, [checkUserSession, mutate]);

  const handleClearSetupData = useCallback(() => {
    setSetupErrors([]);
    mutateQrCode(undefined, false);
  }, [mutateQrCode]);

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
          When two factor authentication is enabled, you will be prompted for a secure, random token
          during authentication. You may retrieve this token from your phone&apos;s Google
          Authenticator application.
        </Typography>

        <Typography variant="body1">
          Two factor authentication is now enabled. Scan the following QR code using your
          phone&apos;s authenticator application or enter the setup key.
        </Typography>

        {!isLoadingQR && qrCodeData && qrCodeData?.svg && (
          // eslint-disable-next-line react/no-danger
          <div dangerouslySetInnerHTML={{ __html: qrCodeData?.svg }} />
        )}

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

      <Stack sx={{ textAlign: 'right' }} direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button fullWidth color="primary" variant="contained" onClick={handleRegenerateCodes}>
          {t('auth.2fa.Regenerete Recovery Codes')}
        </Button>

        <Button fullWidth color="error" variant="contained" onClick={handleDisable}>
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

      <Stack sx={{ textAlign: 'right' }}>
        <Button
          color="primary"
          type="submit"
          variant="contained"
          onClick={() => setSetupModalOpen(true)}
          sx={{ ml: 'auto', width: 0.5 }}
        >
          {t('auth.2fa.Enable')}
        </Button>
      </Stack>

      <TwoFactorSetupModal
        isOpen={setupModalOpen}
        onClose={handleCloseSetupModal}
        requiresConfirmation
        twoFactorEnabled={!!user?.has2FA}
        qrCodeSvg={qrCodeData?.svg ?? null}
        manualSetupKey={qrCodeData?.secretKey ?? qrCodeData?.secret_key ?? null}
        clearSetupData={handleClearSetupData}
        fetchSetupData={handleEnable}
        errors={setupErrors}
      />
    </>
  );

  return <TwoFactorManage canManageTwoFactor twoFactorEnabled={user?.has2FA} requiresConfirmation />;
}
