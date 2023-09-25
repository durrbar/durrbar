/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { EscapeHatchProps } from "@aws-amplify/ui-react/internal";
import { CourseTeacher } from "../API.ts";
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type CourseTeacherUpdateFormInputValues = {
    userID?: string;
    role?: string;
    ratingNumber?: number;
    totalCourses?: number;
    totalReviews?: number;
    totalStudents?: number;
    courseID?: string;
};
export declare type CourseTeacherUpdateFormValidationValues = {
    userID?: ValidationFunction<string>;
    role?: ValidationFunction<string>;
    ratingNumber?: ValidationFunction<number>;
    totalCourses?: ValidationFunction<number>;
    totalReviews?: ValidationFunction<number>;
    totalStudents?: ValidationFunction<number>;
    courseID?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type CourseTeacherUpdateFormOverridesProps = {
    CourseTeacherUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    userID?: PrimitiveOverrideProps<TextFieldProps>;
    role?: PrimitiveOverrideProps<TextFieldProps>;
    ratingNumber?: PrimitiveOverrideProps<TextFieldProps>;
    totalCourses?: PrimitiveOverrideProps<TextFieldProps>;
    totalReviews?: PrimitiveOverrideProps<TextFieldProps>;
    totalStudents?: PrimitiveOverrideProps<TextFieldProps>;
    courseID?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type CourseTeacherUpdateFormProps = React.PropsWithChildren<{
    overrides?: CourseTeacherUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    courseTeacher?: CourseTeacher;
    onSubmit?: (fields: CourseTeacherUpdateFormInputValues) => CourseTeacherUpdateFormInputValues;
    onSuccess?: (fields: CourseTeacherUpdateFormInputValues) => void;
    onError?: (fields: CourseTeacherUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: CourseTeacherUpdateFormInputValues) => CourseTeacherUpdateFormInputValues;
    onValidate?: CourseTeacherUpdateFormValidationValues;
} & React.CSSProperties>;
export default function CourseTeacherUpdateForm(props: CourseTeacherUpdateFormProps): React.ReactElement;
