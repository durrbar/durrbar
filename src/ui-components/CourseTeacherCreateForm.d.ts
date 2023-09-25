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
export declare type CourseTeacherCreateFormInputValues = {
    userID?: string;
    role?: string;
    ratingNumber?: number;
    totalCourses?: number;
    totalReviews?: number;
    totalStudents?: number;
    courseID?: string;
};
export declare type CourseTeacherCreateFormValidationValues = {
    userID?: ValidationFunction<string>;
    role?: ValidationFunction<string>;
    ratingNumber?: ValidationFunction<number>;
    totalCourses?: ValidationFunction<number>;
    totalReviews?: ValidationFunction<number>;
    totalStudents?: ValidationFunction<number>;
    courseID?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type CourseTeacherCreateFormOverridesProps = {
    CourseTeacherCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    userID?: PrimitiveOverrideProps<TextFieldProps>;
    role?: PrimitiveOverrideProps<TextFieldProps>;
    ratingNumber?: PrimitiveOverrideProps<TextFieldProps>;
    totalCourses?: PrimitiveOverrideProps<TextFieldProps>;
    totalReviews?: PrimitiveOverrideProps<TextFieldProps>;
    totalStudents?: PrimitiveOverrideProps<TextFieldProps>;
    courseID?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type CourseTeacherCreateFormProps = React.PropsWithChildren<{
    overrides?: CourseTeacherCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: CourseTeacherCreateFormInputValues) => CourseTeacherCreateFormInputValues;
    onSuccess?: (fields: CourseTeacherCreateFormInputValues) => void;
    onError?: (fields: CourseTeacherCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: CourseTeacherCreateFormInputValues) => CourseTeacherCreateFormInputValues;
    onValidate?: CourseTeacherCreateFormValidationValues;
} & React.CSSProperties>;
export default function CourseTeacherCreateForm(props: CourseTeacherCreateFormProps): React.ReactElement;
