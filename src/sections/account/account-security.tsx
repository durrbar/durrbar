// @mui
import Grid from '@mui/material/Unstable_Grid2';

// types

import AccountMFA from './account-mfa';
//
import AccountChangePassword from './account-change-password';
// import AccountSecurityDevices from './account-security-devices';

// ----------------------------------------------------------------------

export default function AccountSecurity() {
  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={8}>
        <AccountChangePassword />
      </Grid>
      <Grid xs={12} md={4}>
        <AccountMFA />
      </Grid>

      <Grid xs={12}>{/* <AccountSecurityDevices /> */}</Grid>
    </Grid>
  );
}
