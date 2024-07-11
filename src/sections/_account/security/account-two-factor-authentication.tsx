'use client';

import { useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

// import { useBoolean } from 'src/hooks/use-boolean';

import { alpha } from '@mui/material/styles';

import { paths } from 'src/routes/paths-old';
import { useRouter } from 'src/routes/hooks';

import { useTranslate } from 'src/locales';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

import { useAuthContext } from 'src/auth/hooks';
import { enableMFA, disableMFA, mfaRecoveryCodes } from 'src/auth/context';

// ----------------------------------------------------------------------

const data = [
  'Yn8gp4eeyj-RtucpjK5AK',
  'iRZc550ebk-qOZzUsdIMv',
  'emR6P6tKX0-utdxCyn8m5',
  'M1QCT60urV-5NvxYjmvA0',
  'hhK5knYHwu-jz1uhYLou3',
  'IZTHCqs2Wn-zo5MM0FM5b',
  '52h06MtVEs-0uY0L8godE',
  'C2mHzWQeK0-EkqhaXXm0c',
];

export default function AccountTwoFactorAuthentication() {
  const router = useRouter();

  // const passwordShow = useBoolean();

  const { checkUserSession, user } = useAuthContext();

  const searchParams = new URLSearchParams({ returnTo: window.location.pathname }).toString();

  const { t } = useTranslate('auth');

  const handleEnable = useCallback(async () => {
    try {
      const res = await enableMFA();
      console.log(res);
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
      const res = await disableMFA();
      console.log(res);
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
      const res = await mfaRecoveryCodes();
      console.log(res);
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
  }, [checkUserSession, router, searchParams]);

  const renderEnabled = (
    <div>
      <Stack spacing={3} sx={{ mb: 2.5 }}>
        <Stack
          spacing={2}
          sx={{
            p: 3,
            borderRadius: 1,
            border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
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

          <Iconify icon="grommet-icons:qr" width={150} />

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
            {data.map((item, index) => (
              <Typography key={index} variant="body2">
                {item}
              </Typography>
            ))}
          </Stack>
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
      <Stack spacing={3} sx={{ mb: 2.5 }}>
        <Stack
          spacing={3}
          sx={{
            p: 3,
            borderRadius: 1,
            border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
          }}
        >
          {!user?.has2FA && 'Two Factor Authentication is not enabled!'}
        </Stack>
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
