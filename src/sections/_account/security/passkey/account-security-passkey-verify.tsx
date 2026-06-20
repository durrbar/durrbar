'use client';

import { useCallback } from 'react';

import Alert from '@mui/material/Alert';
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import CircularProgress from '@mui/material/CircularProgress';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

import { useRouter, useSearchParams } from 'src/routes/hooks';

import { usePasskeyVerify } from 'src/hooks/use-passkey';

import { Iconify } from 'src/components/iconify';

import { csrf } from 'src/auth/context';
import { useAuthContext } from 'src/auth/hooks';

type Props = {
    routes?: {
        options: { url: string };
        submit: { url: string };
    };
    label?: string;
    loadingLabel?: string;
    separator?: string;
};

export default function AccountSecurityPasskeyVerify({
    routes,
    label,
    loadingLabel,
    separator,
}: Props = {}) {
    const { checkUserSession } = useAuthContext();

    const router = useRouter();

    const theme = useTheme();

    const searchParams = useSearchParams();

    const returnTo = searchParams.get('returnTo');

    const { verify, isLoading, error, isSupported } = usePasskeyVerify({
        // autofill: true,
        ...(routes && {
            routes: {
                options: routes.options.url,
                submit: routes.submit.url,
            },
        }),
        onSuccess: async (response) => {
            await checkUserSession?.();

            router.push(returnTo ?? response.redirect ?? '/dashboard');
        },
    });

    const onVerify = useCallback(async () => {
        await csrf();
        await verify();
    }, [verify])

    if (!isSupported) {
        return null;
    }

    return (
        <>
            <Stack spacing={1}>
                <Badge badgeContent="Recommended" color="secondary" overlap='circular' sx={{ mb: -1, ml: -12 }} />
                <Button
                    type="button"
                    variant="outlined"
                    fullWidth
                    size='large'
                    onClick={onVerify}
                    disabled={isLoading}
                    startIcon={
                        isLoading ? (
                            <CircularProgress size={16} color="inherit" />
                        ) : (
                            <Iconify icon="material-symbols:passkey-rounded" color={theme.vars.palette.primary.main} />
                        )
                    }
                    endIcon={<KeyboardArrowRightIcon />}
                >
                    {isLoading
                        ? (loadingLabel ?? 'Authenticating...')
                        : (label ?? 'Continue with passkey')}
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
