'use client';


import { useRef, useMemo, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DocumentScannerRoundedIcon from '@mui/icons-material/DocumentScannerRounded';

import { useBoolean } from 'src/hooks/use-boolean';

import { varAlpha } from 'src/theme/styles';

import AccountSecurityTwoFactorSetupStep from './steps/account-security-two-factor-setup-step';
import AccountSecurityTwoFactorVerificationStep from './steps/account-security-two-factor-verification-step';

function GridScanIcon() {
    return (
        <Box
            sx={{
                mx: 'auto',
                mb: 2,
                width: 52,
                height: 52,
                borderRadius: '50%',
                border: (theme) => `solid 1px ${theme.vars.palette.divider}`,
                bgcolor: 'background.neutral',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'text.primary',
            }}
        >
            <DocumentScannerRoundedIcon />
        </Box>
    );
}

type Props = {
    isOpen: boolean;
    onClose: () => void;
    requiresConfirmation: boolean;
    twoFactorEnabled: boolean;
    qrCodeSvg: string | null;
    manualSetupKey: string | null;
    clearSetupData: () => void;
    fetchSetupData: () => Promise<void>;
    confirm: (code: string) => Promise<void>;
    errors: string[];
};

export default function AccountSecurityTwoFactorSetupModal({
    isOpen,
    onClose,
    requiresConfirmation,
    twoFactorEnabled,
    qrCodeSvg,
    manualSetupKey,
    clearSetupData,
    fetchSetupData,
    confirm,
    errors,
}: Props) {
    const showVerificationStep = useBoolean();

    const modalConfig = useMemo(() => {
        if (twoFactorEnabled) {
            return {
                title: 'Two-factor authentication enabled',
                description:
                    'Two-factor authentication is now enabled. Scan the QR code or enter the setup key in your authenticator app.',
                buttonText: 'Close',
            };
        }

        if (showVerificationStep) {
            return {
                title: 'Verify authentication code',
                description: 'Enter the 6-digit code from your authenticator app.',
                buttonText: 'Continue',
            };
        }

        return {
            title: 'Enable two-factor authentication',
            description:
                'To finish enabling two-factor authentication, scan the QR code or enter the setup key in your authenticator app.',
            buttonText: 'Continue',
        };
    }, [twoFactorEnabled, showVerificationStep]);

    const resetModalState = useCallback(() => {
        showVerificationStep.onFalse();
        clearSetupData();
    }, [clearSetupData, showVerificationStep]);

    const handleClose = useCallback(() => {
        resetModalState();
        onClose();
    }, [onClose, resetModalState]);

    const handleModalNextStep = useCallback(() => {
        if (requiresConfirmation) {
            showVerificationStep.onTrue();
            return;
        }

        handleClose();
    }, [handleClose, requiresConfirmation, showVerificationStep]);

    const fetchSetupDataRef = useRef(fetchSetupData);

    useEffect(() => {
        fetchSetupDataRef.current = fetchSetupData;
    }, [fetchSetupData]);

    useEffect(() => {
        if (isOpen && !qrCodeSvg) {
            fetchSetupDataRef.current();
        }
    }, [isOpen, qrCodeSvg]);

    return (
        <Dialog fullWidth maxWidth="xs" open={isOpen} onClose={handleClose}>
            <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
                <GridScanIcon />
                {modalConfig.title}
            </DialogTitle>

            <DialogContent sx={{ py: 5 }}>
                <Stack spacing={3}>
                    <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                        {modalConfig.description}
                    </Typography>

                    <Box
                        sx={{
                            p: 3,
                            borderRadius: 1,
                            border: (theme) =>
                                `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
                        }}
                    >
                        {showVerificationStep.value ? (
                            <AccountSecurityTwoFactorVerificationStep
                                onClose={handleClose}
                                confirm={confirm}
                                onBack={() => showVerificationStep.onFalse()}
                            />
                        ) : (
                            <AccountSecurityTwoFactorSetupStep
                                qrCodeSvg={qrCodeSvg}
                                manualSetupKey={manualSetupKey}
                                buttonText={modalConfig.buttonText}
                                onNextStep={handleModalNextStep}
                                errors={errors}
                            />
                        )}
                    </Box>
                </Stack>
            </DialogContent>
        </Dialog>
    );
}
