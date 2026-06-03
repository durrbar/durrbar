'use client';

import { Stack, Divider, Typography } from '@mui/material';

import { ComponentBlock, ComponentContainer } from 'src/sections/_components/component-block';

import AccountPasskey from '../security/account-passkey';
import AccountChangePassword from '../security/account-change-password';
import AccountTwoFactorAuthentication from '../security/account-two-factor-authentication';

// ----------------------------------------------------------------------

export default function AccountSecurityView() {
  return (
    <Stack spacing={6} sx={{ mb: 2.5 }}>
      <Typography variant="h5"> Security </Typography>

      <ComponentBlock title="Change Password">
        <ComponentContainer sx={{ my: 1 }}>
          <AccountChangePassword />
        </ComponentContainer>
      </ComponentBlock>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <ComponentBlock title="Two Factor Authentication">
        <ComponentContainer sx={{ my: 1 }}>
          <AccountTwoFactorAuthentication />
        </ComponentContainer>
      </ComponentBlock>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <ComponentBlock title="Passkeys">
        <ComponentContainer sx={{ my: 1 }}>
          <AccountPasskey canManagePasskeys />
        </ComponentContainer>
      </ComponentBlock>
    </Stack>
  );
}
