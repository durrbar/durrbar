'use client';

import type { IAddressItem } from 'src/types/address';
import type { ICheckoutItem, ICheckoutState, CheckoutContextValue } from 'src/types/checkout';

import { useMemo, Suspense, useEffect, useCallback, createContext } from 'react';

import { paths } from 'src/routes/paths-old';
import { useRouter, useSearchParams } from 'src/routes/hooks';

import { getStorage, useLocalStorage } from 'src/hooks/use-local-storage';

import { PRODUCT_CHECKOUT_STEPS } from 'src/_mock/_product';

import { SplashScreen } from 'src/components/loading-screen';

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

export const CheckoutContext = createContext<CheckoutContextValue | undefined>(undefined);

export const CheckoutConsumer = CheckoutContext.Consumer;

const STORAGE_KEY = 'app-checkout';

const initialState: ICheckoutState = {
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

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export function CheckoutProvider({ children }: Props) {
  return (
    <Suspense fallback={<SplashScreen />}>
      <Container>{children}</Container>
    </Suspense>
  );
}

// ----------------------------------------------------------------------

function Container({ children }: Props) {
  const router = useRouter();

  const searchParams = useSearchParams();

  const activeStep = Number(searchParams.get('step'));

  const { state, setState, setField, canReset, resetState } = useLocalStorage(STORAGE_KEY, initialState);

  const completed = state.activeStep === PRODUCT_CHECKOUT_STEPS.length;

  const updateTotalField = useCallback(() => {
    const totalItems: number = state.items.reduce(
      (total: number, item: ICheckoutItem) => total + item.quantity,
      0
    );

    const subTotal: number = state.items.reduce(
      (total: number, item: ICheckoutItem) => total + item.quantity * item.price,
      0
    );

    setField('subTotal', subTotal);
    setField('totalItems', totalItems);
    setField('shippingAddress', state.shippingAddress);
    setField('billingAddress', state.activeStep === 1 ? null : state.billingAddress);
    setField('discount', state.items.length ? state.discount : 0);
    setField('shippingCharge', state.items.length ? state.shippingCharge : 0);
    setField('total', state.subTotal - state.discount + state.shippingCharge);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    state.items,
    state.discount,
    state.subTotal,
    state.activeStep,
    state.billingAddress,
    state.shippingCharge,
  ]);

  useEffect(() => {
    const restoredValue = getStorage(STORAGE_KEY);
    if (restoredValue) {
      updateTotalField();
    }
  }, [updateTotalField]);

  const initialStep = useCallback(() => {
    if (!activeStep) {
      const href = createUrl('go', 0);
      router.push(href);
    }
  }, [activeStep, router]);

  const onBackStep = useCallback(() => {
    const href = createUrl('back', activeStep);
    router.push(href);
  }, [activeStep, router]);

  const onNextStep = useCallback(() => {
    const href = createUrl('next', activeStep);
    router.push(href);
  }, [activeStep, router]);

  const onGotoStep = useCallback(
    (step: number) => {
      const href = createUrl('go', step);
      router.push(href);
    },
    [router]
  );

  const onAddToCart = useCallback(
    (newItem: ICheckoutItem) => {
      const updatedItems: ICheckoutItem[] = state.items.map((item: ICheckoutItem) => {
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

      setField('items', updatedItems);
    },
    [setField, state.items]
  );

  const onDeleteCart = useCallback(
    (itemId: string) => {
      const updatedItems = state.items.filter((item: ICheckoutItem) => item.id !== itemId);

      setField('items', updatedItems);
    },
    [setField, state.items]
  );

  const onIncreaseQuantity = useCallback(
    (itemId: string) => {
      const updatedItems = state.items.map((item: ICheckoutItem) => {
        if (item.id === itemId) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }
        return item;
      });

      setField('items', updatedItems);
    },
    [setField, state.items]
  );

  const onDecreaseQuantity = useCallback(
    (itemId: string) => {
      const updatedItems = state.items.map((item: ICheckoutItem) => {
        if (item.id === itemId) {
          return {
            ...item,
            quantity: item.quantity - 1,
          };
        }
        return item;
      });

      setField('items', updatedItems);
    },
    [setField, state.items]
  );

  const onCreateBillingAddress = useCallback(
    (address: IAddressItem) => {
      setField('billingAddress', address);
    },
    [setField]
  );

  const onCreateShippingAddress = useCallback(
    (address: IAddressItem) => {
      setField('shippingAddress', address);
    },
    [setField]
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
          setField('discount', calculatePercentage(state.subTotal, dis.amount));
        } else if (dis.type === 'flat') {
          setField('discount', dis.amount);
        }
      }
    },
    [setField, state.subTotal]
  );

  const onApplyShippingCharge = useCallback(
    (charge: number) => {
      setField('shippingCharge', charge);
    },
    [setField]
  );

  // Reset
  const onReset = useCallback(() => {
    if (completed) {
      resetState();
      router.push(paths.eCommerce.product.root);
    }
  }, [completed, resetState, router]);

  const memoizedValue = useMemo(
    () => ({
      ...state,
      canReset,
      onReset,
      onUpdate: setState,
      onUpdateField: setField,
      //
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
      activeStep,
      initialStep,
      onBackStep,
      onNextStep,
      onGotoStep,
    }),
    [activeStep, canReset, completed, initialStep, onAddToCart, onApplyDiscount, onApplyShippingCharge, onBackStep, onCreateBillingAddress, onCreateShippingAddress, onDecreaseQuantity, onDeleteCart, onGotoStep, onIncreaseQuantity, onNextStep, onReset, setField, setState, state]
  );

  return <CheckoutContext.Provider value={memoizedValue}>{children}</CheckoutContext.Provider>;
}

// ----------------------------------------------------------------------

function createUrl(type: 'back' | 'next' | 'go', activeStep: number) {
  const step = { back: activeStep - 1, next: activeStep + 1, go: activeStep }[type];

  const stepParams = new URLSearchParams({ step: `${step}` }).toString();

  return `${paths.checkout}?${stepParams}`;
}
