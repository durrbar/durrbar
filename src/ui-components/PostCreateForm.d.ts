/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { EscapeHatchProps } from "@aws-amplify/ui-react/internal";
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type PostCreateFormInputValues = {
    title?: string;
    tags?: string[];
    publish?: string;
    content?: string;
    coverUrl?: string;
    metaTitle?: string;
    totalViews?: number;
    totalShares?: number;
    description?: string;
    totalComments?: number;
    totalFavorites?: number;
    metaKeywords?: string[];
    metaDescription?: string;
    createdAt?: number;
};
export declare type PostCreateFormValidationValues = {
    title?: ValidationFunction<string>;
    tags?: ValidationFunction<string>;
    publish?: ValidationFunction<string>;
    content?: ValidationFunction<string>;
    coverUrl?: ValidationFunction<string>;
    metaTitle?: ValidationFunction<string>;
    totalViews?: ValidationFunction<number>;
    totalShares?: ValidationFunction<number>;
    description?: ValidationFunction<string>;
    totalComments?: ValidationFunction<number>;
    totalFavorites?: ValidationFunction<number>;
    metaKeywords?: ValidationFunction<string>;
    metaDescription?: ValidationFunction<string>;
    createdAt?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type PostCreateFormOverridesProps = {
    PostCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    title?: PrimitiveOverrideProps<TextFieldProps>;
    tags?: PrimitiveOverrideProps<TextFieldProps>;
    publish?: PrimitiveOverrideProps<TextFieldProps>;
    content?: PrimitiveOverrideProps<TextFieldProps>;
    coverUrl?: PrimitiveOverrideProps<TextFieldProps>;
    metaTitle?: PrimitiveOverrideProps<TextFieldProps>;
    totalViews?: PrimitiveOverrideProps<TextFieldProps>;
    totalShares?: PrimitiveOverrideProps<TextFieldProps>;
    description?: PrimitiveOverrideProps<TextFieldProps>;
    totalComments?: PrimitiveOverrideProps<TextFieldProps>;
    totalFavorites?: PrimitiveOverrideProps<TextFieldProps>;
    metaKeywords?: PrimitiveOverrideProps<TextFieldProps>;
    metaDescription?: PrimitiveOverrideProps<TextFieldProps>;
    createdAt?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type PostCreateFormProps = React.PropsWithChildren<{
    overrides?: PostCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: PostCreateFormInputValues) => PostCreateFormInputValues;
    onSuccess?: (fields: PostCreateFormInputValues) => void;
    onError?: (fields: PostCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PostCreateFormInputValues) => PostCreateFormInputValues;
    onValidate?: PostCreateFormValidationValues;
} & React.CSSProperties>;
export default function PostCreateForm(props: PostCreateFormProps): React.ReactElement;
