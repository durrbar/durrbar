'use client';

import { useRouter } from 'next/navigation';
import { usePasskeyVerify } from '@laravel/passkeys/react';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import KeyRoundedIcon from '@mui/icons-material/KeyRounded';
import CircularProgress from '@mui/material/CircularProgress';

type Props = {
    routes?: {
        options: { url: string };
        submit: { url: string };
    };
    label?: string;
    loadingLabel?: string;
    separator?: string;
};

export default function PasskeyVerify({
    routes,
    label,
    loadingLabel,
    separator,
}: Props = {}) {
    const router = useRouter();

    const { verify, isLoading, error, isSupported } = usePasskeyVerify({
        // autofill: true,
        ...(routes && {
            routes: {
                options: routes.options.url,
                submit: routes.submit.url,
            },
        }),
        onSuccess: (response) => {
            router.push(response.redirect ?? '/dashboard');
        },
    });

    if (!isSupported) {
        return null;
    }

    return (
        <>
            <Stack spacing={1}>
                <Button
                    type="button"
                    variant="outlined"
                    fullWidth
                    onClick={verify}
                    disabled={isLoading}
                    startIcon={
                        isLoading ? (
                            <CircularProgress size={16} color="inherit" />
                        ) : (
                            <KeyRoundedIcon fontSize="small" />
                        )
                    }
                >
                    {isLoading
                        ? (loadingLabel ?? 'Authenticating...')
                        : (label ?? 'Sign in with a passkey')}
                </Button>
                {!!error && <Alert severity="error">{error}</Alert>}
            </Stack>

            <Divider
                sx={{
                    my: 2.5,
                    typography: 'overline',
                    color: 'text.disabled',
                    '&::before, ::after': {
                        borderTopStyle: 'dashed',
                    },
                }}
            >
                {separator ?? 'Or continue with email'}
            </Divider>
        </>
    );
}
