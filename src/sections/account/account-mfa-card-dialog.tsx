import type { DialogProps } from '@mui/material/Dialog';

import { z as zod } from 'zod';
import { QRCodeSVG } from 'qrcode.react';
import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
// components
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

interface Props extends DialogProps {
  onClose: VoidFunction;
  setMfa: any;
}

export default function AccountMFACardDialog({ onClose, setMfa, ...other }: Props) {
  const [code, setCode] = useState<string>('');

  const popover = usePopover();

  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    (async () => {
      try {
        // const user = await Auth.currentAuthenticatedUser();
        // const secretCode = await Auth.setupTOTP(user);
        const str =
          'otpauth://totp/AWSCognito:' +
          'user.username' +
          '?secret=' +
          'secretCode' +
          '&issuer=Durrbar';
        setCode(str);
      } catch (error) {
        console.log(error);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const MFASchema = zod.object({
    code: zod.string().min(1, { message: 'Code is required' }),
  });

  const methods = useForm({
    resolver: zodResolver(MFASchema),
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      // const user = await Auth.currentAuthenticatedUser();
      // await Auth.verifyTotpToken(user, data.code);
      // don't forget to set TOTP as the preferred MFA method
      // await Auth.setPreferredMFA(user, 'TOTP');
      enqueueSnackbar('Update success!');
      setMfa(true);
      popover.onClose();
      onClose();
      reset();
    } catch (error) {
      // Token is not verified
      console.log('error', error);
      enqueueSnackbar(typeof error === 'string' ? error : error.message, { variant: 'error' });
    }
  });

  return (
    <>
      <Dialog maxWidth="sm" onClose={onClose} {...other}>
        <DialogTitle> Setup MFA </DialogTitle>

        <DialogContent sx={{ overflow: 'unset', width: 300 }}>
          <Stack spacing={2.5} sx={{ alignItems: 'center', justifyContent: 'center' }}>
            <QRCodeSVG
              size={200}
              value={code as string}
              imageSettings={{
                src: `/logo/durrbar-icon.svg`,
                x: undefined,
                y: undefined,
                height: 24,
                width: 24,
                excavate: true,
              }}
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="contained" onClick={popover.onOpen}>
            Enable
          </Button>
        </DialogActions>
      </Dialog>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="bottom-center"
        sx={{ maxWidth: 300, typography: 'body2', textAlign: 'center' }}
      >
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Stack spacing={3} sx={{ m: 2 }}>
            <RHFTextField name="code" label="Code" fullWidth />
            <LoadingButton
              type="submit"
              size="small"
              variant="contained"
              loading={isSubmitting}
              sx={{ ml: 'auto' }}
            >
              Submit
            </LoadingButton>
          </Stack>
        </FormProvider>
      </CustomPopover>
    </>
  );
}
