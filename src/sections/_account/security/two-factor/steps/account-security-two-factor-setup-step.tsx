'use client';


import { useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import CheckIcon from '@mui/icons-material/Check';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

import { useBoolean } from 'src/hooks/use-boolean';
import { useCopyToClipboard } from 'src/hooks/use-copy-to-clipboard';

export default function AccountSecurityTwoFactorSetupStep({
    qrCodeSvg,
    manualSetupKey,
    buttonText,
    onNextStep,
    errors,
}: {
    qrCodeSvg: string | null;
    manualSetupKey: string | null;
    buttonText: string;
    onNextStep: () => void;
    errors: string[];
}) {
    const theme = useTheme();
    const copied = useBoolean();
    const { copy } = useCopyToClipboard();

    const onCopy = useCallback(
        (text: string) => {
            if (text) {
                copied.onTrue();
                copy(text);
            }
        },
        [copied, copy]
    );

    useEffect(() => {
        if (!copied.value) return undefined;

        const timeout = window.setTimeout(() => copied.onFalse(), 1500);

        return () => window.clearTimeout(timeout);
    }, [copied]);

    if (errors?.length) {
        return (
            <Stack spacing={1}>
                {errors.map((error) => (
                    <Alert key={error} severity="error">
                        {error}
                    </Alert>
                ))}
            </Stack>
        );
    }

    return (
        <Stack spacing={3} alignItems="center">
            <Box
                sx={{
                    width: 256,
                    height: 256,
                    p: 2.5,
                    borderRadius: 1,
                    border: (muiTheme) => `solid 1px ${muiTheme.vars.palette.divider}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                {qrCodeSvg ? (
                    <Box
                        sx={{
                            width: 1,
                            height: 1,
                            p: 1,
                            borderRadius: 1,
                            bgcolor: 'common.white',
                            '& svg': { width: 1, height: 1 },
                            ...(theme.palette.mode === 'dark' && {
                                filter: 'invert(1) brightness(1.5)',
                            }),
                        }}
                        // eslint-disable-next-line react/no-danger
                        dangerouslySetInnerHTML={{ __html: qrCodeSvg }}
                    />
                ) : (
                    <CircularProgress />
                )}
            </Box>

            <Button fullWidth variant="contained" onClick={onNextStep}>
                {buttonText}
            </Button>

            <Box sx={{ position: 'relative', width: 1 }}>
                <Divider />
                <Box
                    component="span"
                    sx={{
                        px: 1,
                        typography: 'caption',
                        color: 'text.secondary',
                        bgcolor: 'background.paper',
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        whiteSpace: 'nowrap',
                    }}
                >
                    or, enter the code manually
                </Box>
            </Box>

            <TextField
                fullWidth
                value={manualSetupKey ?? ''}
                placeholder="Loading setup key..."
                disabled={!manualSetupKey}
                InputProps={{
                    readOnly: true,
                    endAdornment: (
                        <InputAdornment position="end">
                            {!manualSetupKey ? (
                                <CircularProgress size={18} />
                            ) : (
                                <IconButton edge="end" onClick={() => onCopy(manualSetupKey as string)} aria-label="Copy setup key">
                                    {copied.value ? <CheckIcon fontSize="small" /> : <Tooltip title="Copy"><ContentCopyIcon fontSize="small" /></Tooltip>}
                                </IconButton>
                            )}
                        </InputAdornment>
                    ),
                }}
            />
        </Stack>
    );
}