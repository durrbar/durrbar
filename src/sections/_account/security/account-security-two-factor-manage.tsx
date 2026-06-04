'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';

import { useBoolean } from 'src/hooks/use-boolean';

import { isPasswordConfirmation, handlePasswordConfirmation } from 'src/utils/handle-password-confirmation';

import { useTranslate } from 'src/locales';
import { varAlpha } from 'src/theme/styles';

import { toast } from 'src/components/snackbar';

import { useAuthContext } from 'src/auth/hooks';
import { useTwoFactorAuth } from 'src/auth/hooks/use-two-factor-auth';

import AccountSecurityTwoFactorSetupModal from './two-factor/account-security-two-factor-setup-modal';
import AccountSecurityTwoFactorRecoveryCodes from './two-factor/account-security-two-factor-recovery-codes';

export type Props = {
    canManageTwoFactor?: boolean;
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
};

export default function TwoFactorManage({
    canManageTwoFactor = false,
    requiresConfirmation = false,
    twoFactorEnabled = false,
}: Props) {
    const router = useRouter();
    const showSetupModal = useBoolean();

    const { t } = useTranslate('auth');

    const { checkUserSession } = useAuthContext();

    const {
        enable,
        confirm,
        disable,
        qrCodeSvg,
        hasSetupData,
        manualSetupKey,
        clearSetupData,
        isDisabling,
        isEnabling,
        isLoadingRecoveryCodes,
        fetchSetupData,
        recoveryCodesList,
        fetchRecoveryCodes,
        errors,
    } = useTwoFactorAuth();

    const enableMFA = useCallback(async () => {
        showSetupModal.onTrue();

        try {
            await enable();
        } catch (err) {
            if (!isPasswordConfirmation(err)) {
                toast.error(err?.message);
            }
        }
    }, [enable, showSetupModal]);

    const handleDisable = useCallback(async () => {
        try {
            await disable();
            checkUserSession?.();
            toast.success('2FA disabled successfully!');
        } catch (err) {

            if (!isPasswordConfirmation(err)) {
                toast.error(err?.message);
            }
        }
    }, [checkUserSession, disable]);

    useEffect(() => {
        errors.forEach((error) => {
            handlePasswordConfirmation(error, router);
        });
    }, [errors, router]);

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
                                {t('auth.2fa.twoFactorDescription')}
                            </Typography>
                        </Stack>

                        <LoadingButton
                            color="error"
                            variant="contained"
                            loading={isDisabling}
                            onClick={handleDisable}
                            sx={{ width: { xs: 1, sm: 'fit-content', alignSelf: 'flex-end' } }}
                        >
                            {t('auth.2fa.Disable')}
                        </LoadingButton>
                    </Stack>

                    <AccountSecurityTwoFactorRecoveryCodes
                        recoveryCodesList={recoveryCodesList}
                        fetchRecoveryCodes={fetchRecoveryCodes}
                        isLoadingRecoveryCodes={isLoadingRecoveryCodes}
                        errors={errors}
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
                        {t('auth.2fa.twoFactorSetupDescription')}
                    </Typography>

                    {hasSetupData ? (
                        <Button
                            variant="contained"
                            onClick={showSetupModal.onTrue}
                            sx={{ width: { xs: 1, sm: 'fit-content', alignSelf: 'flex-end' } }}
                        >
                            Continue setup
                        </Button>
                    ) : (
                        <Button
                            variant="contained"
                            startIcon={<SecurityRoundedIcon />}
                            disabled={isEnabling}
                            onClick={enableMFA}
                            sx={{ width: { xs: 1, sm: 'fit-content', alignSelf: 'flex-end' } }}
                        >
                            {t('auth.2fa.Enable')}
                        </Button>)}
                </Stack>
            )}

            <AccountSecurityTwoFactorSetupModal
                isOpen={showSetupModal.value}
                onClose={showSetupModal.onFalse}
                requiresConfirmation={requiresConfirmation}
                twoFactorEnabled={twoFactorEnabled}
                qrCodeSvg={qrCodeSvg}
                manualSetupKey={manualSetupKey}
                clearSetupData={clearSetupData}
                fetchSetupData={fetchSetupData}
                confirm={confirm}
                errors={errors}
            />
        </Stack>
    );
}
