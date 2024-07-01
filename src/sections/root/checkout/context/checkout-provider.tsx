'use client';

import type { IAddressItem } from 'src/types/address';
import type { ICheckoutItem, ICheckoutValue } from 'src/types/checkout';

import { useMemo, useEffect, useCallback } from 'react';

import { paths } from 'src/routes/paths-old';
import { useRouter } from 'src/routes/hooks';

import { useLocalStorage } from 'src/hooks/use-local-storage';

import { PRODUCT_CHECKOUT_STEPS } from 'src/_mock/_product';

import { CheckoutContext } from './checkout-context';

// ----------------------------------------------------------------------

type IDiscount = {
  type: string;
  code: string;
  amount: number;
};

const discountS: IDiscount[] = [
  { type: 'flat', code: 'flat5', amount: 5 },
  { type: 'persent', code: 'persent5', amount: 5 },
];

// ----------------------------------------------------------------------

const STORAGE_KEY = 'checkout';

const initialState = {
  total: 0,
  items: [],
  subTotal: 0,
  discount: 0,
  activeStep: 0,
  totalItems: 0,
  shippingCharge: 0,
  billingAddress: null,
  shippingAddress: null,
};

type Props = {
  children: React.ReactNode;
};

export function CheckoutProvider({ children }: Props) {
  const router = useRouter();

  const [values, setValues] = useLocalStorage(STORAGE_KEY, initialState);

  const setValue = useCallback(
    (name: string, value: number | IAddressItem | ICheckoutItem[]) => {
      setValues((prevState: ICheckoutValue) => ({
        ...prevState,
        [name]: value,
      }));
    },
    [setValues]
  );

  const onGetCart = useCallback(() => {
    const totalItems: number = values.items.reduce(
      (total: number, item: ICheckoutItem) => total + item.quantity,
      0
    );

    const subTotal: number = values.items.reduce(
      (total: number, item: ICheckoutItem) => total + item.quantity * item.price,
      0
    );

    setValue('subTotal', subTotal);
    setValue('totalItems', totalItems);
    setValue('shippingAddress', values.shippingAddress);
    setValue('billingAddress', values.activeStep === 1 ? null : values.billingAddress);
    setValue('discount', values.items.length ? values.discount : 0);
    setValue('shippingCharge', values.items.length ? values.shippingCharge : 0);
    setValue('total', values.subTotal - values.discount + values.shippingCharge);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    values.items,
    values.discount,
    values.subTotal,
    values.activeStep,
    values.billingAddress,
    values.shippingCharge,
  ]);

  useEffect(() => {
    onGetCart();
  }, [onGetCart]);

  const onAddToCart = useCallback(
    (newItem: ICheckoutItem) => {
      const updatedItems: ICheckoutItem[] = values.items.map((item: ICheckoutItem) => {
        if (item.id === newItem.id) {
          const colorsAdded = [...item.colors, ...newItem.colors];

          const colors = colorsAdded.filter((color, index) => colorsAdded.indexOf(color) === index);

          return { ...item, colors, quantity: item.quantity + 1 };
        }
        return item;
      });

      if (!updatedItems.some((item: ICheckoutItem) => item.id === newItem.id)) {
        updatedItems.push(newItem);
      }

      setValue('items', updatedItems);
    },
    [setValue, values.items]
  );

  const onDeleteCart = useCallback(
    (itemId: string) => {
      const updatedItems = values.items.filter((item: ICheckoutItem) => item.id !== itemId);

      setValue('items', updatedItems);
    },
    [setValue, values.items]
  );

  const onBackStep = useCallback(() => {
    setValue('activeStep', values.activeStep - 1);
  }, [setValue, values.activeStep]);

  const onNextStep = useCallback(() => {
    setValue('activeStep', values.activeStep + 1);
  }, [setValue, values.activeStep]);

  const onGotoStep = useCallback(
    (step: number) => {
      setValue('activeStep', step);
    },
    [setValue]
  );

  const onIncreaseQuantity = useCallback(
    (itemId: string) => {
      const updatedItems = values.items.map((item: ICheckoutItem) => {
        if (item.id === itemId) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }
        return item;
      });

      setValue('items', updatedItems);
    },
    [setValue, values.items]
  );

  const onDecreaseQuantity = useCallback(
    (itemId: string) => {
      const updatedItems = values.items.map((item: ICheckoutItem) => {
        if (item.id === itemId) {
          return {
            ...item,
            quantity: item.quantity - 1,
          };
        }
        return item;
      });

      setValue('items', updatedItems);
    },
    [setValue, values.items]
  );

  const onCreateBillingAddress = useCallback(
    (address: IAddressItem) => {
      setValue('billingAddress', address);
    },
    [setValue]
  );

  const onCreateShippingAddress = useCallback(
    (address: IAddressItem) => {
      setValue('shippingAddress', address);
    },
    [setValue]
  );

  const findDis = (dis: IDiscount, code: string) => {
    if (dis.code !== code) {
      return null;
    }
    return dis;
  };

  const calculatePercentage = (value: number, percentage: number) => (value * percentage) / 100;

  const onApplyDiscount = useCallback(
    (code: string) => {
      const dis = discountS.find((disc) => findDis(disc, code));
      if (dis) {
        if (dis?.type === 'persent') {
          setValue('discount', calculatePercentage(values.subTotal, dis.amount));
        } else if (dis.type === 'flat') {
          setValue('discount', dis.amount);
        }
      }
    },
    [setValue, values.subTotal]
  );

  const onApplyShippingCharge = useCallback(
    (charge: number) => {
      setValue('shippingCharge', charge);
    },
    [setValue]
  );

  const completed = values.activeStep === PRODUCT_CHECKOUT_STEPS.length;

  // Reset
  const onReset = useCallback(() => {
    if (completed) {
      setValues(initialState);
      router.replace(paths.eCommerce.product.root);
    }
  }, [completed, router, setValues]);

  const memoizedValue = useMemo(
    () => ({
      ...values,
      completed,
      //
      onAddToCart,
      onDeleteCart,
      //
      onIncreaseQuantity,
      onDecreaseQuantity,
      //
      onCreateBillingAddress,
      onCreateShippingAddress,
      onApplyDiscount,
      onApplyShippingCharge,
      //
      onBackStep,
      onNextStep,
      onGotoStep,
      //
      onReset,
    }),
    [
      completed,
      onAddToCart,
      onApplyDiscount,
      onApplyShippingCharge,
      onBackStep,
      onCreateBillingAddress,
      onCreateShippingAddress,
      onDecreaseQuantity,
      onDeleteCart,
      onGotoStep,
      onIncreaseQuantity,
      onNextStep,
      onReset,
      values,
    ]
  );

  return <CheckoutContext.Provider value={memoizedValue}>{children}</CheckoutContext.Provider>;
}
