/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, SwitchFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
import { EscapeHatchProps } from "@aws-amplify/ui-react/internal";
import { CourseLesson } from "../API.ts";
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type CourseLessonUpdateFormInputValues = {
    userID?: string;
    title?: string;
    duration?: number;
    videoPath?: string;
    unLocked?: boolean;
    description?: string;
    courseID?: string;
};
export declare type CourseLessonUpdateFormValidationValues = {
    userID?: ValidationFunction<string>;
    title?: ValidationFunction<string>;
    duration?: ValidationFunction<number>;
    videoPath?: ValidationFunction<string>;
    unLocked?: ValidationFunction<boolean>;
    description?: ValidationFunction<string>;
    courseID?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type CourseLessonUpdateFormOverridesProps = {
    CourseLessonUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    userID?: PrimitiveOverrideProps<TextFieldProps>;
    title?: PrimitiveOverrideProps<TextFieldProps>;
    duration?: PrimitiveOverrideProps<TextFieldProps>;
    videoPath?: PrimitiveOverrideProps<TextFieldProps>;
    unLocked?: PrimitiveOverrideProps<SwitchFieldProps>;
    description?: PrimitiveOverrideProps<TextFieldProps>;
    courseID?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type CourseLessonUpdateFormProps = React.PropsWithChildren<{
    overrides?: CourseLessonUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    courseLesson?: CourseLesson;
    onSubmit?: (fields: CourseLessonUpdateFormInputValues) => CourseLessonUpdateFormInputValues;
    onSuccess?: (fields: CourseLessonUpdateFormInputValues) => void;
    onError?: (fields: CourseLessonUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: CourseLessonUpdateFormInputValues) => CourseLessonUpdateFormInputValues;
    onValidate?: CourseLessonUpdateFormValidationValues;
} & React.CSSProperties>;
export default function CourseLessonUpdateForm(props: CourseLessonUpdateFormProps): React.ReactElement;
