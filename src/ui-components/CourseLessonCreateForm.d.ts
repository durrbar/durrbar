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
export declare type CourseLessonCreateFormInputValues = {
    userID?: string;
    title?: string;
    duration?: number;
    videoPath?: string;
    unLocked?: boolean;
    description?: string;
    courseID?: string;
};
export declare type CourseLessonCreateFormValidationValues = {
    userID?: ValidationFunction<string>;
    title?: ValidationFunction<string>;
    duration?: ValidationFunction<number>;
    videoPath?: ValidationFunction<string>;
    unLocked?: ValidationFunction<boolean>;
    description?: ValidationFunction<string>;
    courseID?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type CourseLessonCreateFormOverridesProps = {
    CourseLessonCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    userID?: PrimitiveOverrideProps<TextFieldProps>;
    title?: PrimitiveOverrideProps<TextFieldProps>;
    duration?: PrimitiveOverrideProps<TextFieldProps>;
    videoPath?: PrimitiveOverrideProps<TextFieldProps>;
    unLocked?: PrimitiveOverrideProps<SwitchFieldProps>;
    description?: PrimitiveOverrideProps<TextFieldProps>;
    courseID?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type CourseLessonCreateFormProps = React.PropsWithChildren<{
    overrides?: CourseLessonCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: CourseLessonCreateFormInputValues) => CourseLessonCreateFormInputValues;
    onSuccess?: (fields: CourseLessonCreateFormInputValues) => void;
    onError?: (fields: CourseLessonCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: CourseLessonCreateFormInputValues) => CourseLessonCreateFormInputValues;
    onValidate?: CourseLessonCreateFormValidationValues;
} & React.CSSProperties>;
export default function CourseLessonCreateForm(props: CourseLessonCreateFormProps): React.ReactElement;
