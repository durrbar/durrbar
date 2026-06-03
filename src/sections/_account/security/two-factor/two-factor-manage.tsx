'use client';

import useSWR from 'swr';
import { useRouter } from 'next/navigation';
import { useRef, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';

import axios, { fetcher, endpoints } from 'src/utils/axios-old';

import { varAlpha } from 'src/theme/styles';

import { toast } from 'src/components/snackbar';

import { enableMFA, disableMFA } from 'src/auth/context';

import TwoFactorSetupModal from './two-factor-setup-modal';
import TwoFactorRecoveryCodes from './two-factor-recovery-codes';

export type Props = {
    canManageTwoFactor?: boolean;
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
};

type TwoFactorQrCodeData = {
    svg?: string;
    secretKey?: string;
    secret_key?: string;
};

type ApiError = {
    message?: string;
    errors?: Record<string, string[]>;
};

export default function TwoFactorManage({
    canManageTwoFactor = false,
    requiresConfirmation = false,
    twoFactorEnabled = false,
}: Props) {
    const router = useRouter();
    const [showSetupModal, setShowSetupModal] = useState(false);
    const [isEnabling, setIsEnabling] = useState(false);
    const [isDisabling, setIsDisabling] = useState(false);
    const [setupErrors, setSetupErrors] = useState<string[]>([]);
    const [setupData, setSetupData] = useState<TwoFactorQrCodeData | null>(null);
    const prevTwoFactorEnabled = useRef(twoFactorEnabled);

    const {
        data: recoveryCodesList = [],
        mutate: mutateRecoveryCodes,
        error: recoveryCodesError,
    } = useSWR<string[]>(twoFactorEnabled ? endpoints.user.twoFactorRecoveryCodes : null, fetcher);

    const clearSetupData = useCallback(() => {
        setSetupData(null);
        setSetupErrors([]);
    }, []);

    const clearTwoFactorAuthData = useCallback(() => {
        clearSetupData();
        mutateRecoveryCodes([], false);
    }, [clearSetupData, mutateRecoveryCodes]);

    const fetchSetupData = useCallback(async () => {
        setIsEnabling(true);
        setSetupErrors([]);

        try {
            await enableMFA();

            const response = await axios.get<TwoFactorQrCodeData>(endpoints.user.twoFactorQrCode);
            setSetupData(response.data);
        } catch (error) {
            const apiError = error as ApiError;
            const message = apiError?.message || 'Unable to prepare two-factor authentication setup.';

            setSetupErrors([message]);
            toast.error(message);
        } finally {
            setIsEnabling(false);
        }
    }, []);

    const fetchRecoveryCodes = useCallback(async () => {
        await mutateRecoveryCodes();
    }, [mutateRecoveryCodes]);

    const handleDisable = useCallback(async () => {
        setIsDisabling(true);

        try {
            await disableMFA();
            clearTwoFactorAuthData();
            router.refresh();
            toast.success('2FA disabled successfully!');
        } catch (error) {
            const apiError = error as ApiError;
            toast.error(apiError?.message || 'Unable to disable two-factor authentication.');
        } finally {
            setIsDisabling(false);
        }
    }, [clearTwoFactorAuthData, router]);

    const handleStartSetup = useCallback(async () => {
        setShowSetupModal(true);

        if (!setupData?.svg) {
            await fetchSetupData();
        }
    }, [fetchSetupData, setupData?.svg]);

    const handleCloseSetupModal = useCallback(() => {
        setShowSetupModal(false);
        setSetupErrors([]);
        router.refresh();
    }, [router]);

    useEffect(() => {
        if (prevTwoFactorEnabled.current && !twoFactorEnabled) {
            clearTwoFactorAuthData();
        }

        prevTwoFactorEnabled.current = twoFactorEnabled;
    }, [clearTwoFactorAuthData, twoFactorEnabled]);

    if (!canManageTwoFactor) {
        return null;
    }

    return (
        <Stack spacing={3}>
            {twoFactorEnabled ? (
                <Stack spacing={3}>
                    <Stack
                        spacing={2}
                        sx={{
                            p: 3,
                            borderRadius: 1,
                            border: (theme) =>
                                `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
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
                                    color: 'success.main',
                                }}
                            >
                                <SecurityRoundedIcon fontSize="small" />
                            </Box>

                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                You will be prompted for a secure, random pin during login, which you can retrieve
                                from the TOTP-supported application on your phone.
                            </Typography>
                        </Stack>

                        <LoadingButton
                            color="error"
                            variant="contained"
                            loading={isDisabling}
                            onClick={handleDisable}
                            sx={{ width: { xs: 1, sm: 'fit-content' } }}
                        >
                            Disable 2FA
                        </LoadingButton>
                    </Stack>

                    <TwoFactorRecoveryCodes
                        recoveryCodesList={recoveryCodesList}
                        fetchRecoveryCodes={fetchRecoveryCodes}
                        errors={recoveryCodesError?.message ? [recoveryCodesError.message] : []}
                    />
                </Stack>
            ) : (
                <Stack
                    spacing={2}
                    sx={{
                        p: 3,
                        borderRadius: 1,
                        border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
                    }}
                >
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        When you enable two-factor authentication, you will be prompted for a secure pin during
                        login. This pin can be retrieved from a TOTP-supported application on your phone.
                    </Typography>

                    <Button
                        variant="contained"
                        startIcon={<SecurityRoundedIcon />}
                        disabled={isEnabling}
                        onClick={handleStartSetup}
                        sx={{ width: { xs: 1, sm: 'fit-content', alignSelf: 'flex-end' } }}
                    >
                        {setupData?.svg ? 'Continue setup' : 'Enable 2FA'}
                    </Button>
                </Stack>
            )}

            <TwoFactorSetupModal
                isOpen={showSetupModal}
                onClose={handleCloseSetupModal}
                requiresConfirmation={requiresConfirmation}
                twoFactorEnabled={twoFactorEnabled}
                qrCodeSvg={setupData?.svg ?? null}
                manualSetupKey={setupData?.secretKey ?? setupData?.secret_key ?? null}
                clearSetupData={clearSetupData}
                fetchSetupData={fetchSetupData}
                errors={setupErrors}
            />
        </Stack>
    );
}
