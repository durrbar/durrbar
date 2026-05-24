'use client';

import { Stack, Divider, Typography } from '@mui/material';

import { ComponentBlock } from 'src/sections/_components/component-block';

import AccountPasskey from '../security/account-passkey';
import AccountChangePassword from '../security/account-change-password';
import AccountTwoFactorAuthentication from '../security/account-two-factor-authentication';

// ----------------------------------------------------------------------

export default function AccountSecurityView() {
  return (
    <Stack spacing={6} sx={{ mb: 2.5 }}>
      <Typography variant="h5"> Security </Typography>

      <ComponentBlock title="Change Password">
        <AccountChangePassword />
      </ComponentBlock>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <ComponentBlock title="Two Factor Authentication">
        <AccountTwoFactorAuthentication />
      </ComponentBlock>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <ComponentBlock title="Passkeys">
        <AccountPasskey canManagePasskeys />
      </ComponentBlock>
    </Stack>
  );
}
