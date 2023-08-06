import { useEffect, useState } from 'react';
// @mui
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import SecurityIcon from '@mui/icons-material/Security';
// hooks
import { useBoolean } from 'src/hooks/use-boolean';
import { useAuthContext } from 'src/auth/hooks';
import { useSnackbar } from 'src/components/snackbar';
//
import AccountMFACardDialog from './account-mfa-card-dialog';
//
import { Auth } from 'aws-amplify';

// ----------------------------------------------------------------------

export default function AccountMFA() {
    
  const newCard = useBoolean();

  const { user } = useAuthContext();

  const { enqueueSnackbar } = useSnackbar();

  const [mfa, setMfa] = useState<boolean>();

  useEffect(() => {
    if (user?.preferredMFA === "NOMFA") {
      setMfa(false);
    } else if (
      (user?.preferredMFA === 'SMS_MFA') || 
      (user?.preferredMFA === 'SOFTWARE_TOKEN_MFA')) {
      setMfa(true);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function enableSmsType() {
    // Select NOMFA as preferred
    try {
      const user = await Auth.currentAuthenticatedUser();
      await Auth.setPreferredMFA(user, 'SMS');
      setMfa(true);
      enqueueSnackbar('Update success!');
    } catch (error) {
      console.log('error setting up MFA type', error);
      enqueueSnackbar(typeof error === 'string' ? error : error.message, { variant: "error" });
    }
  };

  async function disableMFAType() {
    // Select NOMFA as preferred
    try {
      const user = await Auth.currentAuthenticatedUser();
      await Auth.setPreferredMFA(user, 'NOMFA');
      setMfa(false);
      enqueueSnackbar('Update success!');
    } catch (error) {
      console.log('error setting up MFA type', error);
      enqueueSnackbar(typeof error === 'string' ? error : error.message, { variant: "error" });
    }
  };

  return (
    <>
    <Card sx={{ my: 3 }}>
        <CardHeader
          title="Multi-factor authentication"
        />
        
        <Stack spacing={2} sx={{ p: 2 }}>
          <SecurityIcon color={mfa ? "success" : "error"} sx={{ mx: 'auto', height: 100, width: 100 }} />
          <Typography align="justify" gutterBottom variant="caption" color="silver">
            Two-factor authentication adds an extra layer of security to your account.
            To log in, in addition you&apos;ll need to provide a 6 digit code.
          </Typography>
            {(mfa === false) ? ( <>
              <Button type='button' onClick={newCard.onTrue} variant='outlined' color='primary' >
                Enable Authenticator
              </Button>
              <Divider
                sx={{
                  // my: 0.5,
                  typography: 'overline',
                  color: 'text.disabled',
                  '&::before, ::after': {
                    borderTopStyle: 'dashed',
                  },
                }}
                >
                  OR
              </Divider>
              <Button type='button' onClick={enableSmsType} variant='outlined' color='primary' >
                Enable SMS
              </Button>
              </>) :
              <Button type='button' onClick={disableMFAType} variant='outlined' color='error' >
                Disable
              </Button>
            }
        </Stack>

        
    </Card>

    <AccountMFACardDialog open={newCard.value} onClose={newCard.onFalse} setMfa={setMfa} />
    </>
  );
}
