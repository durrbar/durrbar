'use client';

import type { Passkey } from 'src/types/user';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import KeyRoundedIcon from '@mui/icons-material/KeyRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';

type Props = {
    passkey: Passkey;
    onDelete: (id: number, onError: () => void) => void;
};

export default function PasskeyItem({ passkey, onDelete }: Props) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [openConfirm, setOpenConfirm] = useState(false);

    const handleDelete = () => {
        setIsDeleting(true);
        onDelete(passkey.id, () => setIsDeleting(false));
    };

    return (
        <>
            <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2} sx={{ py: 2 }}>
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
                            color: 'text.secondary',
                        }}
                    >
                        <KeyRoundedIcon fontSize="small" />
                    </Box>

                    <Stack spacing={0.5}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="subtitle2">{passkey.name}</Typography>
                            {!!passkey.authenticator && (
                                <Chip label={passkey.authenticator} size="small" variant="outlined" />
                            )}
                        </Stack>

                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            Added {passkey.created_at_diff}
                            {passkey.last_used_at_diff && (
                                <>
                                    <Box component="span" sx={{ mx: 1, color: 'text.disabled' }}>/</Box>
                                    Last used {passkey.last_used_at_diff}
                                </>
                            )}
                        </Typography>
                    </Stack>
                </Stack>

                <IconButton color="error" onClick={() => setOpenConfirm(true)} aria-label="Remove passkey">
                    <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
            </Stack>

            <Divider />

            <Dialog open={openConfirm} onClose={() => !isDeleting && setOpenConfirm(false)} maxWidth="xs" fullWidth>
                <DialogTitle>Remove passkey</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Are you sure you want to remove the &quot;{passkey.name}&quot;
                        passkey? You will no longer be able to use it to sign
                        in.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirm(false)} disabled={isDeleting}>
                        Cancel
                    </Button>
                    <Button color="error" variant="contained" onClick={handleDelete} disabled={isDeleting}>
                        {isDeleting ? 'Removing...' : 'Remove passkey'}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
