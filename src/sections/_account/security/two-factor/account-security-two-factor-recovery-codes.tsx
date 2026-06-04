'use client';

import { useRef, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';

import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { isPasswordConfirmation, handlePasswordConfirmation } from 'src/utils/handle-password-confirmation';

import { useTranslate } from 'src/locales';
import { varAlpha } from 'src/theme/styles';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

import { useAuthContext } from 'src/auth/hooks';
import { regenerateRecoveryCodes } from 'src/auth/context';

type Props = {
    recoveryCodesList: string[];
    fetchRecoveryCodes: () => Promise<void>;
    isLoadingRecoveryCodes: boolean;
    errors: string[];
};

export default function AccountSecurityTwoFactorRecoveryCodes({
    recoveryCodesList,
    fetchRecoveryCodes,
    isLoadingRecoveryCodes,
    errors,
}: Props) {
    const router = useRouter();

    const { checkUserSession } = useAuthContext();

    const codesAreVisible = useBoolean();

    const codesSectionRef = useRef<HTMLDivElement | null>(null);

    const canRegenerateCodes = recoveryCodesList.length > 0 && codesAreVisible;

    const { t } = useTranslate('auth');

    const handleRegenerateCodes = useCallback(async () => {
        try {
            await regenerateRecoveryCodes();

            await fetchRecoveryCodes();
            checkUserSession?.();
            toast.success('Codes regenerate successfully!');
        } catch (err) {
            if (!isPasswordConfirmation(err)) {
                toast.error(err?.message);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [checkUserSession, router]);

    const toggleCodesVisibility = useCallback(async () => {
        const willOpen = !codesAreVisible.value;

        if (willOpen && !recoveryCodesList.length) {
            await fetchRecoveryCodes();
        }

        codesAreVisible.onToggle();

        if (willOpen) {
            setTimeout(() => {
                codesSectionRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                });
            });
        }
    }, [codesAreVisible, recoveryCodesList.length, fetchRecoveryCodes]);

    useEffect(() => {
        if (
            codesAreVisible.value &&
            Boolean(!recoveryCodesList.length)
        ) {
            fetchRecoveryCodes();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [codesAreVisible, recoveryCodesList.length]);

    useEffect(() => {
        errors.forEach((error) => {
            handlePasswordConfirmation(error, router);
        });
    }, [errors, router]);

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
                        color: 'info.main',
                    }}
                >
                    <Iconify icon="mdi:two-factor-authentication" />
                </Box>

                <Stack spacing={0.5}>
                    <Typography variant="h6">2FA recovery codes</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Recovery codes let you regain access if you lose your 2FA device. Store them in a secure
                        password manager.
                    </Typography>
                </Stack>
            </Stack>


            <Button
                variant="contained"
                startIcon={codesAreVisible.value ? <VisibilityOffIcon /> : <VisibilityIcon />}
                onClick={toggleCodesVisibility}
                aria-expanded={codesAreVisible.value}
                aria-controls="recovery-codes-section"
                sx={{ width: { xs: 1, sm: 'fit-content', alignSelf: 'flex-end' } }}
            >
                {codesAreVisible.value ? 'Hide' : 'View'} recovery codes
            </Button>

            <Box
                id="recovery-codes-section"
                aria-hidden={!codesAreVisible.value}
                sx={{
                    overflow: 'hidden',
                    transition: (theme) =>
                        theme.transitions.create(['max-height', 'opacity'], {
                            duration: theme.transitions.duration.shorter,
                        }),
                    maxHeight: codesAreVisible.value ? 420 : 0,
                    opacity: codesAreVisible.value ? 1 : 0,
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
                                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="space-between">
                                    <Stack >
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
                                    <Stack>
                                        {canRegenerateCodes && (
                                            <LoadingButton
                                                variant="outlined"
                                                startIcon={<RefreshRoundedIcon />}
                                                loading={isLoadingRecoveryCodes}
                                                onClick={handleRegenerateCodes}
                                                aria-describedby="regenerate-warning"
                                                sx={{ width: { xs: 1, sm: 'fit-content' } }}
                                            >
                                                {t('auth.2fa.Regenerete Recovery Codes')}
                                            </LoadingButton>
                                        )}
                                    </Stack>
                                </Stack>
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
