'use client';

import { useMemo } from 'react';
import { useForm } from 'react-hook-form';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { ICheckoutDeliveryOption } from 'src/types/checkout';

import Iconify from 'src/components/iconify';
import { useBoolean } from 'src/hooks/use-boolean';
import FormProvider from 'src/components/hook-form';
import { useCheckoutContext } from 'src/sections/root/checkout/context';

import CheckoutOrderComplete from '../checkout/order-complete';
import EcommerceOrderCompletedView from './ecommerce-order-completed-view';
import EcommerceCheckoutNewCardForm from '../checkout/checkout-new-card-form';
import EcommerceCheckoutOrderSummary from '../checkout/checkout-order-summary';
import EcommerceCheckoutPaymentMethod from '../checkout/checkout-payment-method';
import EcommerceCheckoutShippingMethod from '../checkout/checkout-shipping-method';
import EcommerceCheckoutShippingDetails from '../checkout/checkout-shipping-details';
import EcommerceCheckoutPersonalDetails from '../checkout/checkout-personal-details';

// ----------------------------------------------------------------------

const SHIPPING_OPTIONS: ICheckoutDeliveryOption[] = [
  {
    value: 0,
    label: 'Free',
    description: '5-7 Days delivery',
  },
  {
    value: 10,
    label: 'Standard',
    description: '3-5 Days delivery',
  },
  {
    value: 20,
    label: 'Express',
    description: '2-3 Days delivery',
  },
];

const PAYMENT_OPTIONS = [
  {
    label: 'Paypal',
    value: 'paypal',
    description: '**** **** **** 1234',
  },
  {
    label: 'MasterCard',
    value: 'mastercard',
    description: '**** **** **** 3456',
  },
  {
    label: 'Visa',
    value: 'visa',
    description: '**** **** **** 6789',
  },
];

// ----------------------------------------------------------------------

export default function EcommerceCheckoutView() {
  const sameBilling = useBoolean();

  const {
    discount,
    items,
    total,
    onReset,
    subTotal,
    completed,
    onGotoStep,
    onDeleteCart,
    billingAddress,
    shippingCharge,
    shippingAddress,
    onApplyDiscount,
    onDecreaseQuantity,
    onIncreaseQuantity,
    onApplyShippingCharge,
  } = useCheckoutContext();

  const formOpen = useBoolean();

  const defaultValues = useMemo(
    () => ({
      shippingCharge: shippingCharge,
      billingAddress: billingAddress,
      shippingAddress: shippingAddress,
      paymentMethods: 'mastercard',
      newCard: {
        cardNumber: '',
        cardHolder: '',
        expirationDate: '',
        ccv: '',
      },
    }),
    [billingAddress, shippingAddress, shippingCharge]
  );

  const methods = useForm({
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      onGotoStep(3);
      console.log('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Container
      sx={{
        overflow: 'hidden',
        pt: 5,
        pb: { xs: 5, md: 10 },
      }}
    >
      <Typography variant="h3" sx={{ mb: 5 }}>
        Checkout
      </Typography>
      {completed ? (
        <CheckoutOrderComplete // should be implement in e-commerce
          open={completed}
        >
          <EcommerceOrderCompletedView />
        </CheckoutOrderComplete>
      ) : (
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Grid container spacing={{ xs: 5, md: 8 }}>
            <Grid xs={12} md={7}>
              <Stack spacing={5} divider={<Divider sx={{ borderStyle: 'dashed' }} />}>
                <div>
                  <StepLabel title="Personal Details" step="1" />
                  <EcommerceCheckoutPersonalDetails />
                </div>

                <div>
                  <StepLabel title="Shipping Information" step="2" />
                  <EcommerceCheckoutShippingDetails
                    sameBilling={sameBilling.value}
                    onChangeSameBilling={sameBilling.onToggle}
                  />
                </div>

                <div>
                  <StepLabel title="Shipping Method" step="3" />
                  <EcommerceCheckoutShippingMethod
                    options={SHIPPING_OPTIONS}
                    onApplyShipping={onApplyShippingCharge}
                  />
                </div>

                <div>
                  <StepLabel title="Payment Method" step="4" />

                  <EcommerceCheckoutPaymentMethod options={PAYMENT_OPTIONS} />

                  <Divider sx={{ my: 3 }} />

                  <Stack alignItems="flex-end">
                    <Button
                      color={formOpen.value ? 'error' : 'inherit'}
                      startIcon={
                        <Iconify icon={formOpen.value ? 'carbon:close' : 'carbon:add'} width={24} />
                      }
                      onClick={formOpen.onToggle}
                    >
                      {formOpen.value ? 'Cancel' : 'Add New Card'}
                    </Button>
                  </Stack>

                  <Collapse in={formOpen.value} unmountOnExit>
                    <EcommerceCheckoutNewCardForm />
                  </Collapse>
                </div>
              </Stack>
            </Grid>

            <Grid xs={12} md={5}>
              <EcommerceCheckoutOrderSummary
                tax={7}
                total={total}
                subtotal={subTotal}
                discount={discount}
                items={items}
                loading={isSubmitting}
                onDelete={onDeleteCart}
                shippingCharge={shippingCharge}
                onApplyDiscount={onApplyDiscount}
                onIncreaseQuantity={onIncreaseQuantity}
                onDecreaseQuantity={onDecreaseQuantity}
              />
            </Grid>
          </Grid>
        </FormProvider>
      )}
    </Container>
  );
}

// ----------------------------------------------------------------------

type StepLabelProps = {
  step: string;
  title: string;
};

function StepLabel({ step, title }: StepLabelProps) {
  return (
    <Stack direction="row" alignItems="center" sx={{ mb: 3, typography: 'h6' }}>
      <Box
        sx={{
          mr: 1.5,
          width: 28,
          height: 28,
          flexShrink: 0,
          display: 'flex',
          typography: 'h6',
          borderRadius: '50%',
          alignItems: 'center',
          bgcolor: 'primary.main',
          justifyContent: 'center',
          color: 'primary.contrastText',
        }}
      >
        {step}
      </Box>
      {title}
    </Stack>
  );
}
