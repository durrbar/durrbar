// @mui
import Grid from '@mui/material/Unstable_Grid2';
// types
import { IUserAccountBillingHistory } from 'src/types/user';
import { IPaymentCard } from 'src/types/payment';
import { IAddressItem } from 'src/types/address';
//
import AccountBillingPlan from './account-billing-plan';
import AccountBillingPayment from './account-billing-payment';
import AccountBillingHistory from './account-billing-history';
import AccountBillingAddress from './account-billing-address';
import AccountChangePassword from './account-change-password';
import AccountMFA from './account-mfa';
import AccountSecurityDevices from './account-security-devices';

// ----------------------------------------------------------------------

export default function AccountSecurity() {
  return (
    <Grid container spacing={3} >      
      <Grid xs={12} md={8}>
        <AccountChangePassword />
      </Grid>
      <Grid xs={12} md={4}>
        <AccountMFA />
      </Grid>
      
      <Grid xs={12}>
      <AccountSecurityDevices />
      </Grid>
    </Grid>
  );
}
