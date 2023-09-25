/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, SwitchFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
import { EscapeHatchProps } from "@aws-amplify/ui-react/internal";
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type CourseCreateFormInputValues = {
    userID?: string;
    slug?: string;
    price?: string;
    level?: string;
    coverUrl?: string;
    category?: string;
    skills?: string[];
    priceSale?: number;
    resources?: number;
    totalHours?: number;
    description?: string;
    bestSeller?: boolean;
    languages?: string[];
    learnList?: string[];
    ratingNumber?: number;
    totalQuizzes?: number;
    totalReviews?: number;
    totalStudents?: number;
};
export declare type CourseCreateFormValidationValues = {
    userID?: ValidationFunction<string>;
    slug?: ValidationFunction<string>;
    price?: ValidationFunction<string>;
    level?: ValidationFunction<string>;
    coverUrl?: ValidationFunction<string>;
    category?: ValidationFunction<string>;
    skills?: ValidationFunction<string>;
    priceSale?: ValidationFunction<number>;
    resources?: ValidationFunction<number>;
    totalHours?: ValidationFunction<number>;
    description?: ValidationFunction<string>;
    bestSeller?: ValidationFunction<boolean>;
    languages?: ValidationFunction<string>;
    learnList?: ValidationFunction<string>;
    ratingNumber?: ValidationFunction<number>;
    totalQuizzes?: ValidationFunction<number>;
    totalReviews?: ValidationFunction<number>;
    totalStudents?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type CourseCreateFormOverridesProps = {
    CourseCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    userID?: PrimitiveOverrideProps<TextFieldProps>;
    slug?: PrimitiveOverrideProps<TextFieldProps>;
    price?: PrimitiveOverrideProps<TextFieldProps>;
    level?: PrimitiveOverrideProps<TextFieldProps>;
    coverUrl?: PrimitiveOverrideProps<TextFieldProps>;
    category?: PrimitiveOverrideProps<TextFieldProps>;
    skills?: PrimitiveOverrideProps<TextFieldProps>;
    priceSale?: PrimitiveOverrideProps<TextFieldProps>;
    resources?: PrimitiveOverrideProps<TextFieldProps>;
    totalHours?: PrimitiveOverrideProps<TextFieldProps>;
    description?: PrimitiveOverrideProps<TextFieldProps>;
    bestSeller?: PrimitiveOverrideProps<SwitchFieldProps>;
    languages?: PrimitiveOverrideProps<TextFieldProps>;
    learnList?: PrimitiveOverrideProps<TextFieldProps>;
    ratingNumber?: PrimitiveOverrideProps<TextFieldProps>;
    totalQuizzes?: PrimitiveOverrideProps<TextFieldProps>;
    totalReviews?: PrimitiveOverrideProps<TextFieldProps>;
    totalStudents?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type CourseCreateFormProps = React.PropsWithChildren<{
    overrides?: CourseCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: CourseCreateFormInputValues) => CourseCreateFormInputValues;
    onSuccess?: (fields: CourseCreateFormInputValues) => void;
    onError?: (fields: CourseCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: CourseCreateFormInputValues) => CourseCreateFormInputValues;
    onValidate?: CourseCreateFormValidationValues;
} & React.CSSProperties>;
export default function CourseCreateForm(props: CourseCreateFormProps): React.ReactElement;
