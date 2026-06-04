'use client';

import { Stack, Divider, Typography } from '@mui/material';

import { ComponentBlock, ComponentContainer } from 'src/sections/_components/component-block';

import { useAuthContext } from 'src/auth/hooks';

import AccountPasskey from '../security/account-security-passkey-manage';
import AccountChangePassword from '../security/account-security-change-password';
import AccountSecurityTwoFactorManage from '../security/account-security-two-factor-manage';

// ----------------------------------------------------------------------

export default function AccountSecurityView() {

  const { user } = useAuthContext();

  return (
    <Stack spacing={6} sx={{ mb: 2.5 }}>
      <Typography variant="h5"> Security </Typography>

      <ComponentBlock title="Change Password">
        <ComponentContainer sx={{ my: 1 }}>
          <AccountChangePassword />
        </ComponentContainer>
      </ComponentBlock>

      <Divider sx={{ borderStyle: 'dashed', my: 5 }} />

      <ComponentBlock title="Two Factor Authentication">
        <ComponentContainer sx={{ my: 1 }}>
          <AccountSecurityTwoFactorManage canManageTwoFactor twoFactorEnabled={user?.twoFactorEnabled} requiresConfirmation />
        </ComponentContainer>
      </ComponentBlock>

      <Divider sx={{ borderStyle: 'dashed', my: 5 }} />

      <ComponentBlock title="Passkeys">
        <ComponentContainer sx={{ my: 1 }}>
          <AccountPasskey canManagePasskeys />
        </ComponentContainer>
      </ComponentBlock>
    </Stack>
  );
}
