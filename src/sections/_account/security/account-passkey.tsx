'use client';

import type { Passkey } from 'src/types/user';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import KeyRoundedIcon from '@mui/icons-material/KeyRounded';

import PasskeyItem from './passkey/passkey-item';
import PasskeyRegister from './passkey/passkey-register';

export type Props = {
    canManagePasskeys?: boolean;
    passkeys?: Passkey[];
};

function EmptyState() {
    return (
        <Stack spacing={1} alignItems="center" sx={{ py: 6, px: 3, textAlign: 'center' }}>
            <Box
                sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    bgcolor: 'background.neutral',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'text.secondary',
                }}
            >
                <KeyRoundedIcon />
            </Box>
            <Typography variant="subtitle1">No passkeys yet</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Add a passkey to sign in without a password.
            </Typography>
        </Stack>
    );
}

export default function AccountPasskey({ canManagePasskeys = false, passkeys = [] }: Props) {
    const router = useRouter();

    const handleDelete = useCallback(
        async (id: number, onError: () => void) => {
            try {
                const response = await fetch(`/passkeys/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest',
                        Accept: 'application/json',
                    },
                });

                if (!response.ok) {
                    onError();
                    return;
                }

                router.refresh();
            } catch {
                onError();
            }
        },
        [router]
    );

    const handleRegisterSuccess = useCallback(() => {
        router.refresh();
    }, [router]);

    if (!canManagePasskeys) {
        return null;
    }

    return (
        <Stack spacing={3}>
            <Stack spacing={0.5}>
                <Typography variant="h6">Passkeys</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Manage your passkeys for passwordless sign-in.
                </Typography>
            </Stack>

            <Box sx={{ border: (theme) => `1px solid ${theme.vars.palette.divider}`, borderRadius: 1, overflow: 'hidden' }}>
                {passkeys.length > 0 ? (
                    passkeys.map((passkey) => (
                        <PasskeyItem key={passkey.id} passkey={passkey} onDelete={handleDelete} />
                    ))
                ) : (
                    <EmptyState />
                )}
            </Box>

            <PasskeyRegister onSuccess={handleRegisterSuccess} />
        </Stack>
    );
}
