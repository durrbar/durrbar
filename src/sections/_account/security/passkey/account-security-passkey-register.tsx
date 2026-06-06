"use client";

import { useState, useEffect } from 'react';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';
import { usePasskeyRegister } from 'src/hooks/use-passkey';

import { endpoints, buildApiUrl } from 'src/utils/axios-old';
import { isPasswordConfirmation, toPasswordConfirmation } from 'src/utils/handle-password-confirmation';

import { varAlpha } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';

type Props = {
    onSuccess: VoidFunction;
};

export default function AccountSecurityPasskeyRegister({ onSuccess }: Props) {
    const showForm = useBoolean();

    const router = useRouter();

    const [name, setName] = useState(() => {
        const ua = navigator.userAgent;

        const browser = ['Chrome', 'Firefox', 'Safari', 'Edge', 'Opera'].find((browserName) =>
            new RegExp(browserName).test(ua)
        );

        const os = ['iPhone', 'iPad', 'Android', 'Mac', 'Windows'].find((osName) =>
            new RegExp(osName).test(ua)
        );

        return [browser, os].filter(Boolean).join(' on ') || '';
    });

    const passkeyRegisterUrl = buildApiUrl(endpoints.user.passkeys);

    const { register, isLoading, error, errorInstance, isSupported } = usePasskeyRegister({
        routes: {
            options: `${passkeyRegisterUrl}/options`,
            submit: passkeyRegisterUrl,
        },
        onSuccess: () => {
            setName('');
            showForm.onFalse();
            onSuccess();
        }
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            return;
        }

        await register(name);
    };

    useEffect(() => {
        if (isPasswordConfirmation(error)) {
            toPasswordConfirmation(router)
        }
    }, [error, router])

    const handleCancel = () => {
        showForm.onFalse();
        setName('');
    };

    if (!isSupported) {
        return (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Passkeys are not supported in this browser.
            </Typography>
        );
    }

    if (!showForm.value) {
        return (
            <Stack sx={{ textAlign: 'right' }}>
                <Button
                    color="inherit"
                    variant="contained"
                    sx={{ ml: 'auto' }}
                    onClick={showForm.onTrue}
                    startIcon={<Iconify icon="material-symbols:passkey-rounded" />}
                >
                    Add passkey
                </Button>
            </Stack>
        );
    }

    return (
        <Stack
            component="form"
            spacing={2}
            onSubmit={handleSubmit}
            sx={{
                p: 3,
                borderRadius: 1,
                border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
                bgcolor: (theme) => varAlpha(theme.vars.palette.grey['500Channel'], 0.04),
            }}
        >
            <Stack spacing={1}>
                <TextField
                    id="passkey-name"
                    label="Passkey name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., MacBook Pro, iPhone"
                    autoFocus
                    fullWidth
                />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    A name helps you identify this passkey later.
                </Typography>
            </Stack>

            {!!error && (
                <Alert severity="error">
                    {error}
                    {errorInstance ? ` (${errorInstance.name})` : ''}
                </Alert>
            )}

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                <Button type="submit" disabled={isLoading || !name.trim()}>
                    {isLoading ? 'Registering...' : 'Register passkey'}
                </Button>
                <Button type="button" variant="outlined" onClick={handleCancel}>
                    Cancel
                </Button>
            </Stack>
        </Stack>
    );
}
