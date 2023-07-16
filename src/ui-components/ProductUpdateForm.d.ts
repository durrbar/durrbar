/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { EscapeHatchProps } from "@aws-amplify/ui-react/internal";
import { Product } from "../models";
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type ProductUpdateFormInputValues = {
    sku?: string;
    name?: string;
    code?: string;
    price?: string;
    taxes?: string;
    tags?: string[];
    gender?: string;
    sizes?: string[];
    publish?: string;
    coverUrl?: string;
    images?: string[];
    colors?: string[];
    quantity?: number;
    category?: string;
    available?: number;
    totalSold?: number;
    description?: string;
    totalRatings?: number;
    totalReviews?: number;
    inventoryType?: string;
    subDescription?: string;
    priceSale?: number;
    createdAt?: number;
};
export declare type ProductUpdateFormValidationValues = {
    sku?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    code?: ValidationFunction<string>;
    price?: ValidationFunction<string>;
    taxes?: ValidationFunction<string>;
    tags?: ValidationFunction<string>;
    gender?: ValidationFunction<string>;
    sizes?: ValidationFunction<string>;
    publish?: ValidationFunction<string>;
    coverUrl?: ValidationFunction<string>;
    images?: ValidationFunction<string>;
    colors?: ValidationFunction<string>;
    quantity?: ValidationFunction<number>;
    category?: ValidationFunction<string>;
    available?: ValidationFunction<number>;
    totalSold?: ValidationFunction<number>;
    description?: ValidationFunction<string>;
    totalRatings?: ValidationFunction<number>;
    totalReviews?: ValidationFunction<number>;
    inventoryType?: ValidationFunction<string>;
    subDescription?: ValidationFunction<string>;
    priceSale?: ValidationFunction<number>;
    createdAt?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type ProductUpdateFormOverridesProps = {
    ProductUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    sku?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    code?: PrimitiveOverrideProps<TextFieldProps>;
    price?: PrimitiveOverrideProps<TextFieldProps>;
    taxes?: PrimitiveOverrideProps<TextFieldProps>;
    tags?: PrimitiveOverrideProps<TextFieldProps>;
    gender?: PrimitiveOverrideProps<TextFieldProps>;
    sizes?: PrimitiveOverrideProps<TextFieldProps>;
    publish?: PrimitiveOverrideProps<TextFieldProps>;
    coverUrl?: PrimitiveOverrideProps<TextFieldProps>;
    images?: PrimitiveOverrideProps<TextFieldProps>;
    colors?: PrimitiveOverrideProps<TextFieldProps>;
    quantity?: PrimitiveOverrideProps<TextFieldProps>;
    category?: PrimitiveOverrideProps<TextFieldProps>;
    available?: PrimitiveOverrideProps<TextFieldProps>;
    totalSold?: PrimitiveOverrideProps<TextFieldProps>;
    description?: PrimitiveOverrideProps<TextFieldProps>;
    totalRatings?: PrimitiveOverrideProps<TextFieldProps>;
    totalReviews?: PrimitiveOverrideProps<TextFieldProps>;
    inventoryType?: PrimitiveOverrideProps<TextFieldProps>;
    subDescription?: PrimitiveOverrideProps<TextFieldProps>;
    priceSale?: PrimitiveOverrideProps<TextFieldProps>;
    createdAt?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type ProductUpdateFormProps = React.PropsWithChildren<{
    overrides?: ProductUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    product?: Product;
    onSubmit?: (fields: ProductUpdateFormInputValues) => ProductUpdateFormInputValues;
    onSuccess?: (fields: ProductUpdateFormInputValues) => void;
    onError?: (fields: ProductUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: ProductUpdateFormInputValues) => ProductUpdateFormInputValues;
    onValidate?: ProductUpdateFormValidationValues;
} & React.CSSProperties>;
export default function ProductUpdateForm(props: ProductUpdateFormProps): React.ReactElement;
