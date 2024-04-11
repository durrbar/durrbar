import type { IAddressItem } from './address';
import { IUserItem } from './user';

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
    name: string;
    rating: number;
    comment: string;
    helpful: number;
    avatar_url: string;
    is_purchased: boolean;
    attachments?: string[];
    created_at: Date;
};


export type IRatingItem = {
    name: string;
    count: number;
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
    cover_url: string;
    images: string[];
    colors: string[];
    quantity: number;
    category: string;
    available: number;
    total_sold: number;
    description: string;
    total_ratings: number;
    total_reviews: number;
    inventory_type: string;
    sub_description: string;
    price_sale: number | null;
    reviews: IProductReview[];
    created_at: Date;
    ratings: IRatingItem[];
    sale_label: {
        enabled: boolean;
        content: string;
    };
    new_label: {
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
    cover_url: string;
    available: number;
    price: number;
    colors: string[];
    size: string;
    quantity: number;
    sub_total: number;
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
    active_step: number;
    total_items: number;
    cart: ICheckoutCartItem[];
    billing: IAddressItem | null;
};