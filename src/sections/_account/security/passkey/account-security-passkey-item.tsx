'use client';

import type { IPasskey } from 'src/types/user';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';

type Props = {
    passkey: IPasskey;
    onDelete: (id: string, onError: () => void) => void;
};

export default function AccountSecurityPasskeyItem({ passkey, onDelete }: Props) {
    const isDeleting = useBoolean();
    const openConfirm = useBoolean();

    const handleDelete = () => {
        isDeleting.onTrue();
        onDelete(passkey.id, () => isDeleting.onFalse());
    };

    return (
        <>
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                spacing={2}
                sx={{ py: 2, px: 3 }}
            >
                <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 1.5,
                            bgcolor: 'background.neutral',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'primary.main',
                        }}
                    >
                        <Iconify icon="material-symbols:passkey-rounded" />
                    </Box>

                    <Stack spacing={0.5}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="subtitle2">{passkey.name}</Typography>
                            {!!passkey.authenticator && (
                                <Chip label={passkey.authenticator} size="small" variant="outlined" />
                            )}
                        </Stack>

                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            Added {passkey.createdAt}
                            {passkey.lastUsedAt && (
                                <>
                                    <Box component="span" sx={{ mx: 1, color: 'text.disabled' }}>
                                        /
                                    </Box>
                                    Last used {passkey.lastUsedAt}
                                </>
                            )}
                        </Typography>
                    </Stack>
                </Stack>

                <IconButton color="error" onClick={() => openConfirm.onTrue()} aria-label="Remove passkey">
                    <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
            </Stack>

            <Divider />

            <Dialog
                open={openConfirm.value}
                onClose={() => !isDeleting && openConfirm.onFalse()}
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle>Remove passkey</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Are you sure you want to remove the <strong>{passkey.name}</strong> passkey? You will no
                        longer be able to use it to sign in.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => openConfirm.onFalse()} disabled={isDeleting.value}>
                        Cancel
                    </Button>
                    <Button
                        color="error"
                        variant="contained"
                        onClick={handleDelete}
                        disabled={isDeleting.value}
                    >
                        {isDeleting.value ? 'Removing...' : 'Remove passkey'}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export function AccountSecurityPasskeyItemSkeleton() {
    return (
        <>
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                spacing={2}
                sx={{ py: 2, px: 3 }}
            >
                <Stack direction="row" spacing={2} alignItems="center">
                    <Skeleton variant="rounded" width={40} height={40} sx={{ borderRadius: 1.5 }} />

                    <Stack spacing={0.5}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Skeleton variant="text" width={140} height={24} />
                            <Skeleton variant="rounded" width={84} height={24} sx={{ borderRadius: 999 }} />
                        </Stack>

                        <Skeleton variant="text" width={220} height={20} />
                    </Stack>
                </Stack>

                <Skeleton variant="circular" width={32} height={32} />
            </Stack>

            <Divider />
        </>
    );
}
