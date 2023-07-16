/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { EscapeHatchProps } from "@aws-amplify/ui-react/internal";
import { Post } from "../models";
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type PostUpdateFormInputValues = {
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
export declare type PostUpdateFormValidationValues = {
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
export declare type PostUpdateFormOverridesProps = {
    PostUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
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
export declare type PostUpdateFormProps = React.PropsWithChildren<{
    overrides?: PostUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    post?: Post;
    onSubmit?: (fields: PostUpdateFormInputValues) => PostUpdateFormInputValues;
    onSuccess?: (fields: PostUpdateFormInputValues) => void;
    onError?: (fields: PostUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PostUpdateFormInputValues) => PostUpdateFormInputValues;
    onValidate?: PostUpdateFormValidationValues;
} & React.CSSProperties>;
export default function PostUpdateForm(props: PostUpdateFormProps): React.ReactElement;
