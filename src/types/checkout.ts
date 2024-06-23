import type { IAddressItem } from './address';

// ----------------------------------------------------------------------

export type ICheckoutItem = {
  id: string;
  name: string;
  coverUrl: string;
  available: number;
  price: number;
  colors: string[];
  size: string;
  quantity: number;
  subTotal: number;
};

export type ICheckoutDeliveryOption = {
  value: number;
  label: string;
  description: string;
};

export type ICheckoutPaymentOption = {
  value: string;
  label: string;
  description: string;
};

export type ICheckoutCardOption = {
  value: string;
  label: string;
};

export type ICheckoutValue = {
  total: number;
  subTotal: number;
  discount: number;
  activeStep: number;
  totalItems: number;
  items: ICheckoutItem[];
  shippingCharge: number;
  billingAddress: IAddressItem | null;
  shippingAddress: IAddressItem | null;
};

export type CheckoutContextProps = ICheckoutValue & {
  completed: boolean;
  //
  onAddToCart: (newItem: Omit<ICheckoutItem, 'subTotal'>) => void;
  onDeleteCart: (itemId: string) => void;
  //
  onIncreaseQuantity: (itemId: string) => void;
  onDecreaseQuantity: (itemId: string) => void;
  //
  onBackStep: VoidFunction;
  onNextStep: VoidFunction;
  onGotoStep: (step: number) => void;
  //
  onCreateBillingAddress: (address: IAddressItem) => void;
  onCreateShippingAddress: (address: IAddressItem) => void;
  onApplyDiscount: (code: string) => void;
  onApplyShippingCharge: (charge: number) => void;
  //
  canReset: boolean;
  onReset: VoidFunction;
};
