import type { DialogProps } from '@mui/material';

import React from 'react';
import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { LoadingButton } from '@mui/lab';
import {
    Button,
    Dialog,
    Typography,
    DialogTitle,
    DialogActions,
    DialogContent,
} from '@mui/material';

import axios from 'src/utils/axios-old';
import { fData } from 'src/utils/format-number';

import { toast } from 'src/components/snackbar';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';

interface Props extends DialogProps {
    onClose: VoidFunction;
    photo_url: string | File;
}

export default function UploadPhoto({ onClose, photo_url, ...other }: Props) {
    const { checkUserSession } = useAuthContext();

    const AccountPersonalSchema = zod.object({
        photo: schemaHelper.file(),
    });

    const methods = useForm({
        resolver: zodResolver(AccountPersonalSchema),
    });

    const {
        reset,
        handleSubmit,
        formState: { isSubmitting },
    } = methods;

    const onSubmit = handleSubmit(async (data) => {
        if (data) {
            try {
                await axios.post('api/v1/user/profile-photo', data, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });

                reset();
                checkUserSession?.();
                onClose();

                toast.success('Upload success!');
            } catch (error) {
                console.error(error);
            }
        }
    });
    return (
        <Dialog fullWidth maxWidth="sm" onClose={onClose} {...other}>
            <Form methods={methods} onSubmit={onSubmit}>
                <DialogTitle sx={{ typography: 'h3', pb: 3 }}>Photo</DialogTitle>

                <DialogContent sx={{ py: 0 }}>
                    <Field.UploadAvatar
                        name="photo"
                        helperText={
                            <Typography
                                variant="caption"
                                sx={{
                                    mt: 3,
                                    mx: 'auto',
                                    display: 'block',
                                    textAlign: 'center',
                                    color: 'text.disabled',
                                }}
                            >
                                Allowed *.jpeg, *.jpg, *.png, *.gif
                                <br /> max size of {fData(3145728)}
                            </Typography>
                        }
                    />
                </DialogContent>

                <DialogActions>
                    <Button variant="outlined" onClick={onClose} color="inherit">
                        Cancel
                    </Button>

                    <LoadingButton color="inherit" type="submit" variant="contained" loading={isSubmitting}>
                        Upload
                    </LoadingButton>
                </DialogActions>
            </Form>
        </Dialog>
    );
}
