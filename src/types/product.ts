import { IErrorType } from './error';
import type { IAddressItem } from './address';
import { IUserItem } from './user';
import { IReviewItem } from './review';

// ----------------------------------------------------------------------

export type IProductFilterValue = string | string[] | number | number[];

export type IProductFilters = {
  rating: string;
  gender: string[];
  category: string;
  colors: string[];
  priceRange: number[];
};

// ----------------------------------------------------------------------

export type IProductReviewNewForm = {
  rating: number | null;
  review: string;
  name: string;
  email: string;
};

export type IProductReview = {
  id: string;
  userID: string;
  user: IUserItem;
  rating: number;
  comment: string;
  helpful: number;
  isPurchased: boolean;
  attachments?: string[];
  productID: string;
  createdAt: Date;
};

export type IRatingItem = {
  name: string;
  starCount: number;
  reviewCount: number;
};

export type IProductItem = {
  id: string;
  sku: string;
  name: string;
  code: string;
  price: number;
  taxes: number;
  tags: string[];
  gender: string;
  sizes: string[];
  publish: string;
  coverUrl: string;
  s3CoverUrl: string;
  images: string[];
  s3Images: string[];
  colors: string[];
  memories?: string[];
  quantity: number;
  category: string;
  available: number;
  totalSold: number;
  description: string;
  totalRatings: number;
  totalReviews: number;
  inventoryType: string;
  subDescription: string;
  priceSale: number | null;
  reviews: {
    items: IReviewItem[]
  };
  createdAt: Date;
  ratings: IRatingItem[];
  saleLabel: {
    enabled: boolean;
    content: string;
  };
  newLabel: {
    enabled: boolean;
    content: string;
  };
};

export type IProductTableFilterValue = string | string[];

export type IProductTableFilters = {
  name: string;
  stock: string[];
  publish: string[];
};

// ----------------------------------------------------------------------

export type ICheckoutCartItem = {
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

export type IProductCheckoutState = {
  activeStep: number;
  cart: ICheckoutCartItem[];
  subTotal: number;
  total: number;
  discount: number;
  shipping: number;
  billing: IAddressItem | null;
  totalItems: number;
};

export type ICheckout = {
  total: number;
  subTotal: number;
  discount: number;
  shipping: number;
  activeStep: number;
  totalItems: number;
  cart: ICheckoutCartItem[];
  billing: IAddressItem | null;
};

export type IProductState = {
  products: IProductItem[];
  product: IProductItem | null;
  checkout: IProductCheckoutState;
  productsStatus: {
    loading: boolean;
    empty: boolean;
    error: IErrorType;
  };
  productStatus: {
    loading: boolean;
    error: IErrorType;
  };
}