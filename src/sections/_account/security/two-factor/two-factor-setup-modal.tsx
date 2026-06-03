'use client';

import { MuiOtpInput } from 'mui-one-time-password-input';
import { useRef, useMemo, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import FormHelperText from '@mui/material/FormHelperText';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DocumentScannerRoundedIcon from '@mui/icons-material/DocumentScannerRounded';

import axios, { endpoints } from 'src/utils/axios-old';

import { varAlpha } from 'src/theme/styles';

const OTP_MAX_LENGTH = 6;

type ApiError = {
    message?: string;
    errors?: {
        code?: string[];
    };
};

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

function TwoFactorSetupStep({
    qrCodeSvg,
    manualSetupKey,
    buttonText,
    onNextStep,
    errors,
}: {
    qrCodeSvg: string | null;
    manualSetupKey: string | null;
    buttonText: string;
    onNextStep: () => void;
    errors: string[];
}) {
    const theme = useTheme();
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(async () => {
        if (!manualSetupKey || !navigator?.clipboard) return;

        await navigator.clipboard.writeText(manualSetupKey);
        setCopied(true);
    }, [manualSetupKey]);

    useEffect(() => {
        if (!copied) return undefined;

        const timeout = window.setTimeout(() => setCopied(false), 1500);

        return () => window.clearTimeout(timeout);
    }, [copied]);

    if (errors?.length) {
        return (
            <Stack spacing={1}>
                {errors.map((error) => (
                    <Alert key={error} severity="error">
                        {error}
                    </Alert>
                ))}
            </Stack>
        );
    }

    return (
        <Stack spacing={3} alignItems="center">
            <Box
                sx={{
                    width: 256,
                    height: 256,
                    p: 2.5,
                    borderRadius: 1,
                    border: (muiTheme) => `solid 1px ${muiTheme.vars.palette.divider}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                {qrCodeSvg ? (
                    <Box
                        sx={{
                            width: 1,
                            height: 1,
                            p: 1,
                            borderRadius: 1,
                            bgcolor: 'common.white',
                            '& svg': { width: 1, height: 1 },
                            ...(theme.palette.mode === 'dark' && {
                                filter: 'invert(1) brightness(1.5)',
                            }),
                        }}
                        // eslint-disable-next-line react/no-danger
                        dangerouslySetInnerHTML={{ __html: qrCodeSvg }}
                    />
                ) : (
                    <CircularProgress />
                )}
            </Box>

            <Button fullWidth variant="contained" onClick={onNextStep}>
                {buttonText}
            </Button>

            <Box sx={{ position: 'relative', width: 1 }}>
                <Divider />
                <Box
                    component="span"
                    sx={{
                        px: 1,
                        typography: 'caption',
                        color: 'text.secondary',
                        bgcolor: 'background.paper',
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        whiteSpace: 'nowrap',
                    }}
                >
                    or, enter the code manually
                </Box>
            </Box>

            <TextField
                fullWidth
                value={manualSetupKey ?? ''}
                placeholder="Loading setup key..."
                disabled={!manualSetupKey}
                InputProps={{
                    readOnly: true,
                    endAdornment: (
                        <InputAdornment position="end">
                            {!manualSetupKey ? (
                                <CircularProgress size={18} />
                            ) : (
                                <IconButton edge="end" onClick={handleCopy} aria-label="Copy setup key">
                                    {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                                </IconButton>
                            )}
                        </InputAdornment>
                    ),
                }}
            />
        </Stack>
    );
}

function TwoFactorVerificationStep({
    onClose,
    onBack,
}: {
    onClose: () => void;
    onBack: () => void;
}) {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const inputRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        inputRef.current?.querySelector('input')?.focus();
    }, []);

    const handleSubmit = useCallback(
        async (event: React.FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            setError('');
            setIsSubmitting(true);

            try {
                await axios.post(endpoints.user.confirmedTwoFactorAuthentication, { code });
                onClose();
            } catch (submitError) {
                const apiError = submitError as ApiError;

                setError(
                    apiError?.errors?.code?.[0] ||
                    apiError?.message ||
                    'The authentication code could not be confirmed.'
                );
            } finally {
                setIsSubmitting(false);
            }
        },
        [code, onClose]
    );

    return (
        <Stack component="form" spacing={3} onSubmit={handleSubmit}>
            <Stack spacing={1.5} alignItems="center">
                <Box ref={inputRef} sx={{ width: 1 }}>
                    <MuiOtpInput
                        autoFocus
                        gap={1}
                        length={OTP_MAX_LENGTH}
                        sx={{ width: 1 }}
                        value={code}
                        onChange={(value) => {
                            setCode(value.replace(/\D/g, '').slice(0, OTP_MAX_LENGTH));
                            setError('');
                        }}
                        TextFieldsProps={{
                            disabled: isSubmitting,
                            error: !!error,
                            placeholder: '-',
                            inputProps: {
                                inputMode: 'numeric',
                                pattern: '[0-9]*',
                            },
                        }}
                    />
                    {!!error && (
                        <FormHelperText error sx={{ px: 2 }}>
                            {error}
                        </FormHelperText>
                    )}
                </Box>
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                <Button fullWidth variant="outlined" onClick={onBack} disabled={isSubmitting}>
                    Back
                </Button>
                <LoadingButton
                    fullWidth
                    type="submit"
                    variant="contained"
                    loading={isSubmitting}
                    disabled={code.length < OTP_MAX_LENGTH}
                >
                    Confirm
                </LoadingButton>
            </Stack>
        </Stack>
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
    errors: string[];
};

export default function TwoFactorSetupModal({
    isOpen,
    onClose,
    requiresConfirmation,
    twoFactorEnabled,
    qrCodeSvg,
    manualSetupKey,
    clearSetupData,
    fetchSetupData,
    errors,
}: Props) {
    const [showVerificationStep, setShowVerificationStep] = useState(false);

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
        setShowVerificationStep(false);
        clearSetupData();
    }, [clearSetupData]);

    const handleClose = useCallback(() => {
        resetModalState();
        onClose();
    }, [onClose, resetModalState]);

    const handleModalNextStep = useCallback(() => {
        if (requiresConfirmation) {
            setShowVerificationStep(true);
            return;
        }

        handleClose();
    }, [handleClose, requiresConfirmation]);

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

            <DialogContent sx={{ pt: 1 }}>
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
                        {showVerificationStep ? (
                            <TwoFactorVerificationStep
                                onClose={handleClose}
                                onBack={() => setShowVerificationStep(false)}
                            />
                        ) : (
                            <TwoFactorSetupStep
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
