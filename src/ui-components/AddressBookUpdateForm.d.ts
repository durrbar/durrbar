/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, SwitchFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
import { EscapeHatchProps } from "@aws-amplify/ui-react/internal";
import { AddressBook } from "../API.ts";
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type AddressBookUpdateFormInputValues = {
    name?: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
    phoneNumber?: string;
    primary?: boolean;
    addressType?: string;
};
export declare type AddressBookUpdateFormValidationValues = {
    name?: ValidationFunction<string>;
    address?: ValidationFunction<string>;
    city?: ValidationFunction<string>;
    state?: ValidationFunction<string>;
    country?: ValidationFunction<string>;
    zipCode?: ValidationFunction<string>;
    phoneNumber?: ValidationFunction<string>;
    primary?: ValidationFunction<boolean>;
    addressType?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type AddressBookUpdateFormOverridesProps = {
    AddressBookUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    address?: PrimitiveOverrideProps<TextFieldProps>;
    city?: PrimitiveOverrideProps<TextFieldProps>;
    state?: PrimitiveOverrideProps<TextFieldProps>;
    country?: PrimitiveOverrideProps<TextFieldProps>;
    zipCode?: PrimitiveOverrideProps<TextFieldProps>;
    phoneNumber?: PrimitiveOverrideProps<TextFieldProps>;
    primary?: PrimitiveOverrideProps<SwitchFieldProps>;
    addressType?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type AddressBookUpdateFormProps = React.PropsWithChildren<{
    overrides?: AddressBookUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    addressBook?: AddressBook;
    onSubmit?: (fields: AddressBookUpdateFormInputValues) => AddressBookUpdateFormInputValues;
    onSuccess?: (fields: AddressBookUpdateFormInputValues) => void;
    onError?: (fields: AddressBookUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: AddressBookUpdateFormInputValues) => AddressBookUpdateFormInputValues;
    onValidate?: AddressBookUpdateFormValidationValues;
} & React.CSSProperties>;
export default function AddressBookUpdateForm(props: AddressBookUpdateFormProps): React.ReactElement;
