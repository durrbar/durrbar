'use client';

import { useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import KeyRoundedIcon from '@mui/icons-material/KeyRounded';

import { endpoints } from 'src/utils/axios-old';

import { deletePasskey, useGetPasskeys } from 'src/auth/context/actions';

import AccountSecurityPasskeyRegister from './passkey/account-security-passkey-register';
import AccountSecurityPasskeyItem, { AccountSecurityPasskeyItemSkeleton } from './passkey/account-security-passkey-item';

export type Props = {
    canManagePasskeys?: boolean;
};

export default function AccountPasskey({ canManagePasskeys = false, }: Props) {

    const { passkeys, passkeysLoading, passkeysEmpty, mutate } = useGetPasskeys();

    const handleDelete = useCallback(
        async (id: string, onError: () => void) => {
            await deletePasskey(id);
        },
        []
    );

    const handleRegisterSuccess = useCallback(() => {
        mutate(endpoints.user.passkeys);
    }, [mutate]);

    if (!canManagePasskeys) {
        return null;
    }

    return (
        <Stack spacing={3}>

            <Box sx={{ border: (theme) => `1px solid ${theme.vars.palette.divider}`, borderRadius: 1, overflow: 'hidden' }}>
                {
                    passkeysLoading ? (
                        [...Array(4)].map((_, index) => (<AccountSecurityPasskeyItemSkeleton key={index} />))
                    ) : passkeysEmpty || passkeys.length === 0 ? (
                        <EmptyState />
                    ) : (
                        passkeys.map((passkey) => (
                            <AccountSecurityPasskeyItem
                                key={passkey.id}
                                passkey={passkey}
                                onDelete={handleDelete}
                            />
                        ))
                    )
                }
            </Box>

            <AccountSecurityPasskeyRegister onSuccess={handleRegisterSuccess} />
        </Stack>
    );
}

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