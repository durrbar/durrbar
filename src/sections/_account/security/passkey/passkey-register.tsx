'use client'

import { useState } from 'react';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { useBoolean } from 'src/hooks/use-boolean';
import { usePasskeyRegister } from 'src/hooks/use-passkey';

import { varAlpha } from 'src/theme/styles';

type Props = {
    onSuccess: () => void;
};

export default function PasskeyRegistration({ onSuccess }: Props) {
    const showForm = useBoolean();

    const [name, setName] = useState(() => {
        const ua = navigator.userAgent;

        const browser = ['Chrome', 'Firefox', 'Safari', 'Edge', 'Opera'].find(
            (browserName) => new RegExp(browserName).test(ua),
        );

        const os = ['iPhone', 'iPad', 'Android', 'Mac', 'Windows'].find((osName) =>
            new RegExp(osName).test(ua),
        );

        return [browser, os].filter(Boolean).join(' on ') || '';
    });

    const { register, isLoading, error, errorInstance, isSupported } = usePasskeyRegister({
        routes: {
            options: "//api.durrbar.test/api/v1/user/passkeys/options",
            submit: "//api.durrbar.test/api/v1/user/passkeys",
        },
        onSuccess: () => {
            setName('');
            showForm.onFalse();
            onSuccess();
        },
        onError: (err) => {
            console.group('Passkey register error');
            console.error('name:', err.name);
            console.error('message:', err.message);
            console.error('error object:', err);
            console.groupEnd();
        },
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            return;
        }

        await fetch('//api.durrbar.test/sanctum/csrf-cookie', {
            credentials: 'include',
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                Accept: 'application/json',
            },
        });

        // Temporary diagnostics: verify server-side registration options/session state.
        const optionsRes = await fetch('//api.durrbar.test/api/v1/user/passkeys/options', {
            credentials: 'include',
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                Accept: 'application/json',
            },
        });

        let optionsJson: unknown = null;
        try {
            optionsJson = await optionsRes.json();
        } catch {
            optionsJson = null;
        }

        console.group('Passkey register preflight');
        console.log('options status:', optionsRes.status);
        console.log('options ok:', optionsRes.ok);
        console.log('options payload:', optionsJson);
        console.log('current origin:', window.location.origin);
        console.groupEnd();

        await register(name);
    };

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
            <Button variant="outlined" onClick={showForm.onTrue}>
                Add passkey
            </Button>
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
                border: (theme) =>
                    `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
                bgcolor: 'background.neutral',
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
