'use client';

import { useRef, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import KeyRoundedIcon from '@mui/icons-material/KeyRounded';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';

import { varAlpha } from 'src/theme/styles';

import { regenerateRecoveryCodes } from 'src/auth/context';

type Props = {
  recoveryCodesList: string[];
  fetchRecoveryCodes: () => Promise<void>;
  errors: string[];
};

export default function TwoFactorRecoveryCodes({
  recoveryCodesList,
  fetchRecoveryCodes,
  errors,
}: Props) {
  const [codesAreVisible, setCodesAreVisible] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const codesSectionRef = useRef<HTMLDivElement | null>(null);

  const canRegenerateCodes = recoveryCodesList.length > 0 && codesAreVisible;

  const toggleCodesVisibility = useCallback(async () => {
    if (!codesAreVisible && !recoveryCodesList.length) {
      await fetchRecoveryCodes();
    }

    setCodesAreVisible((current) => !current);

    if (!codesAreVisible) {
      window.setTimeout(() => {
        codesSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      });
    }
  }, [codesAreVisible, fetchRecoveryCodes, recoveryCodesList.length]);

  const handleRegenerateCodes = useCallback(async () => {
    setIsRegenerating(true);

    try {
      await regenerateRecoveryCodes();
      await fetchRecoveryCodes();
    } finally {
      setIsRegenerating(false);
    }
  }, [fetchRecoveryCodes]);

  useEffect(() => {
    if (!recoveryCodesList.length) {
      fetchRecoveryCodes();
    }
  }, [fetchRecoveryCodes, recoveryCodesList.length]);

  return (
    <Stack
      spacing={3}
      sx={{
        p: 3,
        borderRadius: 1,
        border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="flex-start">
        <Box
          sx={{
            width: 40,
            height: 40,
            flexShrink: 0,
            borderRadius: 1.5,
            bgcolor: 'background.neutral',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'text.secondary',
          }}
        >
          <KeyRoundedIcon fontSize="small" />
        </Box>

        <Stack spacing={0.5}>
          <Typography variant="h6">2FA recovery codes</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Recovery codes let you regain access if you lose your 2FA device. Store them in a secure
            password manager.
          </Typography>
        </Stack>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="space-between">
        <Button
          variant="contained"
          startIcon={codesAreVisible ? <VisibilityOffIcon /> : <VisibilityIcon />}
          onClick={toggleCodesVisibility}
          aria-expanded={codesAreVisible}
          aria-controls="recovery-codes-section"
          sx={{ width: { xs: 1, sm: 'fit-content' } }}
        >
          {codesAreVisible ? 'Hide' : 'View'} recovery codes
        </Button>

        {canRegenerateCodes && (
          <LoadingButton
            variant="outlined"
            startIcon={<RefreshRoundedIcon />}
            loading={isRegenerating}
            onClick={handleRegenerateCodes}
            aria-describedby="regenerate-warning"
            sx={{ width: { xs: 1, sm: 'fit-content' } }}
          >
            Regenerate codes
          </LoadingButton>
        )}
      </Stack>

      <Box
        id="recovery-codes-section"
        aria-hidden={!codesAreVisible}
        sx={{
          overflow: 'hidden',
          transition: (theme) =>
            theme.transitions.create(['max-height', 'opacity'], {
              duration: theme.transitions.duration.shorter,
            }),
          maxHeight: codesAreVisible ? 420 : 0,
          opacity: codesAreVisible ? 1 : 0,
        }}
      >
        <Stack spacing={2}>
          {errors?.length ? (
            errors.map((error) => (
              <Alert key={error} severity="error">
                {error}
              </Alert>
            ))
          ) : (
            <>
              <Stack
                ref={codesSectionRef}
                spacing={1}
                role="list"
                aria-label="Recovery codes"
                sx={{
                  p: 2,
                  borderRadius: 1,
                  bgcolor: 'background.neutral',
                  typography: 'body2',
                  fontFamily: 'monospace',
                }}
              >
                {recoveryCodesList.length
                  ? recoveryCodesList.map((code) => (
                      <Typography
                        key={code}
                        component="div"
                        role="listitem"
                        variant="body2"
                        sx={{ fontFamily: 'monospace', userSelect: 'text' }}
                      >
                        {code}
                      </Typography>
                    ))
                  : Array.from({ length: 8 }, (_, index) => <Skeleton key={index} height={20} />)}
              </Stack>

              <Typography
                id="regenerate-warning"
                variant="caption"
                sx={{ color: 'text.secondary' }}
              >
                Each recovery code can be used once to access your account and will be removed after
                use. If you need more, click Regenerate codes above.
              </Typography>
            </>
          )}
        </Stack>
      </Box>
    </Stack>
  );
}
