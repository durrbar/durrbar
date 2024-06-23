'use client';

import { Divider } from '@mui/material';

import AccountChangePassword from '../security/account-change-password';
import AccountTwoFactorAuthentication from '../security/account-two-factor-authentication';

// ----------------------------------------------------------------------

export default function AccountSecurityView() {
  return (
    <>
      <AccountChangePassword />

      <Divider sx={{ my: 3, borderStyle: 'dashed' }} />

      <AccountTwoFactorAuthentication />
    </>
  );
}
