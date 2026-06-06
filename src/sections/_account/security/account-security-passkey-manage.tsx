'use client';

import { mutate } from 'swr';
import { useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import KeyRoundedIcon from '@mui/icons-material/KeyRounded';

import { useRouter } from 'src/routes/hooks';

import { endpoints } from 'src/utils/axios-old';
import { isPasswordConfirmation, toPasswordConfirmation } from 'src/utils/handle-password-confirmation';

import { deletePasskey, useGetPasskeys } from 'src/actions/user/passkeys';

import AccountSecurityPasskeyRegister from './passkey/account-security-passkey-register';
import AccountSecurityPasskeyItem, { AccountSecurityPasskeyItemSkeleton } from './passkey/account-security-passkey-item';

export type Props = {
    canManagePasskeys?: boolean;
};

export default function AccountPasskey({ canManagePasskeys = false, }: Props) {

    const { passkeys, passkeysLoading, passkeysEmpty } = useGetPasskeys();

    const router = useRouter();

    const handleDelete = useCallback(
        async (id: string) => {
            try {
                await deletePasskey(id);
            } catch (error) {
                if (isPasswordConfirmation(error)) {
                    toPasswordConfirmation(router)
                }
            }
        },
        [router]
    );

    const handleRegisterSuccess = useCallback(() => {
        mutate(endpoints.user.passkeys);
    }, []);

    if (!canManagePasskeys) {
        return null;
    }

    return (
        <Stack spacing={3}>

            <>
                {
                    passkeysLoading ? (
                        [...Array(4)].map((_, index) => (<AccountSecurityPasskeyItemSkeleton key={index} />))
                    ) : passkeysEmpty || passkeys.length === 0 ? (
                        <EmptyState />
                    ) : (
                        <Stack spacing={1.5}>
                            {passkeys.map((passkey) => (
                                <AccountSecurityPasskeyItem
                                    key={passkey.id}
                                    passkey={passkey}
                                    onDelete={() => handleDelete(passkey.id)}
                                />
                            ))}
                        </Stack>
                    )
                }
            </>

            <AccountSecurityPasskeyRegister onSuccess={handleRegisterSuccess} />
        </Stack>
    );
}

function EmptyState() {
    return (
        <Stack spacing={1} alignItems="center" sx={{ py: 6, px: 3, textAlign: 'center', border: (theme) => `1px solid ${theme.vars.palette.divider}`, borderRadius: 1, overflow: 'hidden' }}>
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