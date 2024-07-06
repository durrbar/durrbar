import { useState, useEffect } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import SecurityIcon from '@mui/icons-material/Security';

// import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { toast } from 'src/components/snackbar';

import { useAuthContext } from 'src/auth/hooks';
import { enableMFA, disableMFA } from 'src/auth/context';

import AccountMFACardDialog from './account-mfa-card-dialog';
//

// ----------------------------------------------------------------------

export default function AccountMFA() {
  const newCard = useBoolean();

  const { user } = useAuthContext();

  const [mfa, setMfa] = useState<boolean>(false);

  console.log('AccountMFA [mfa, setMfa]', mfa);

  // const router = useRouter();

  const searchParams = new URLSearchParams({ returnTo: window.location.pathname }).toString();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    if (user?.has2FA) {
      setMfa(true);
    }
  }, [user?.has2FA]);

  // async function enableSmsType() {
  //   try {
  //     setMfa(true);
  //     enqueueSnackbar('Update success!');
  //   } catch (error) {
  //     console.log('error setting up MFA type', error);
  //     enqueueSnackbar(typeof error === 'string' ? error : error.message, { variant: 'error' });
  //   }
  // }

  async function handleEnableMFA() {
    await enableMFA(searchParams);
    setMfa(true);
    toast('Update success!');
  }

  async function disableMFAType() {
    // Select NOMFA as preferred
    try {
      // const user = await Auth.currentAuthenticatedUser();
      await disableMFA(searchParams);
      setMfa(false);
      toast('Update success!');
    } catch (error) {
      console.log('error setting up MFA type', error);
      toast.error(typeof error === 'string' ? error : error.message);
    }
  }

  return (
    <>
      <Card sx={{ my: 3 }}>
        <CardHeader title="Multi-factor authentication" />

        <Stack spacing={2} sx={{ p: 2 }}>
          <SecurityIcon
            color={mfa ? 'success' : 'error'}
            sx={{ mx: 'auto', height: 100, width: 100 }}
          />
          <Typography align="justify" gutterBottom variant="caption" color="silver">
            Two-factor authentication adds an extra layer of security to your account. To log in, in
            addition you&apos;ll need to provide a 6 digit code.
          </Typography>
          {mfa === false ? (
            <Button
              type="button"
              onClick={() => handleEnableMFA()}
              variant="outlined"
              color="primary"
            >
              Enable MFA
            </Button>
          ) : (
            <Button type="button" onClick={() => disableMFAType()} variant="outlined" color="error">
              Disable
            </Button>
          )}
        </Stack>
      </Card>

      <AccountMFACardDialog open={newCard.value} onClose={newCard.onFalse} setMfa={setMfa} />
    </>
  );
}
