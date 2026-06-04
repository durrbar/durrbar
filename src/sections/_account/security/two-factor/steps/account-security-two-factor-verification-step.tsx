'use client';

import { z as zod } from 'zod';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';

import { useAuthContext } from "src/auth/hooks";

import { OTP_MAX_LENGTH } from '../../../../../auth/hooks/use-two-factor-auth';

type ApiError = {
    message?: string;
    errors?: {
        code?: string[];
    };
};

export default function AccountSecurityTwoFactorVerificationStep({
    onClose,
    onBack,
    confirm,
}: {
    onClose: () => void;
    onBack: () => void;
    confirm: (code: string) => Promise<void>;
}) {
    const { checkUserSession } = useAuthContext();

    const TwoFASchema = zod.object({
        code: zod
            .string()
            .min(1, { message: 'Code is required' })
            .length(OTP_MAX_LENGTH, { message: `Code must be exactly ${OTP_MAX_LENGTH} digits` })
            .regex(/^\d+$/, { message: 'Code must contain only numbers' }),
    });

    const defaultValues = useMemo(
        () => ({
            code: ''
        }),
        []
    );

    const methods = useForm({
        resolver: zodResolver(TwoFASchema),
        defaultValues,
    });

    const {
        reset,
        handleSubmit,
        watch,
        setError,
        formState: { isSubmitting, errors },
    } = methods;

    const codeValue = watch('code');

    const onSubmit = handleSubmit(async (data) => {
        try {
            await confirm(data.code);

            checkUserSession?.();
            reset();
            onClose();

            toast.success('2FA enabled successfully!');
        } catch (submitError) {
            const apiError = submitError as ApiError;

            // Map API errors back to the react-hook-form 'code' field
            setError('code', {
                type: 'manual',
                message:
                    apiError?.errors?.code?.[0] ||
                    apiError?.message ||
                    'The authentication code could not be confirmed.',
            });
        }
    });

    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <Stack spacing={1.5} alignItems="center" sx={{ width: 1, mb: 3 }} >
                <Field.Code
                    autoFocus
                    name='code'
                />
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
                    disabled={!!errors.code || codeValue?.length !== OTP_MAX_LENGTH}
                >
                    Confirm
                </LoadingButton>
            </Stack>
        </Form>
    );
}