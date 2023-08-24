/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type CreateAddressBookInput = {
  id?: string | null,
  name: string,
  address?: string | null,
  city?: string | null,
  state?: string | null,
  country?: string | null,
  zipCode?: string | null,
  phoneNumber?: string | null,
  user?: string | null,
  primary?: boolean | null,
  addressType?: string | null,
};

export type ModelAddressBookConditionInput = {
  name?: ModelStringInput | null,
  address?: ModelStringInput | null,
  city?: ModelStringInput | null,
  state?: ModelStringInput | null,
  country?: ModelStringInput | null,
  zipCode?: ModelStringInput | null,
  phoneNumber?: ModelStringInput | null,
  user?: ModelStringInput | null,
  primary?: ModelBooleanInput | null,
  addressType?: ModelStringInput | null,
  and?: Array< ModelAddressBookConditionInput | null > | null,
  or?: Array< ModelAddressBookConditionInput | null > | null,
  not?: ModelAddressBookConditionInput | null,
};

export type ModelStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export enum ModelAttributeTypes {
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
  _null = "_null",
}


export type ModelSizeInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
};

export type ModelBooleanInput = {
  ne?: boolean | null,
  eq?: boolean | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
};

export type AddressBook = {
  __typename: "AddressBook",
  id: string,
  name: string,
  address?: string | null,
  city?: string | null,
  state?: string | null,
  country?: string | null,
  zipCode?: string | null,
  phoneNumber?: string | null,
  user?: string | null,
  primary?: boolean | null,
  addressType?: string | null,
  createdAt: string,
  updatedAt: string,
};

export type UpdateAddressBookInput = {
  id: string,
  name?: string | null,
  address?: string | null,
  city?: string | null,
  state?: string | null,
  country?: string | null,
  zipCode?: string | null,
  phoneNumber?: string | null,
  user?: string | null,
  primary?: boolean | null,
  addressType?: string | null,
};

export type DeleteAddressBookInput = {
  id: string,
};

export type ModelAddressBookFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  address?: ModelStringInput | null,
  city?: ModelStringInput | null,
  state?: ModelStringInput | null,
  country?: ModelStringInput | null,
  zipCode?: ModelStringInput | null,
  phoneNumber?: ModelStringInput | null,
  user?: ModelStringInput | null,
  primary?: ModelBooleanInput | null,
  addressType?: ModelStringInput | null,
  and?: Array< ModelAddressBookFilterInput | null > | null,
  or?: Array< ModelAddressBookFilterInput | null > | null,
  not?: ModelAddressBookFilterInput | null,
};

export type ModelIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export type ModelAddressBookConnection = {
  __typename: "ModelAddressBookConnection",
  items:  Array<AddressBook | null >,
  nextToken?: string | null,
};

export type ModelSubscriptionAddressBookFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  address?: ModelSubscriptionStringInput | null,
  city?: ModelSubscriptionStringInput | null,
  state?: ModelSubscriptionStringInput | null,
  country?: ModelSubscriptionStringInput | null,
  zipCode?: ModelSubscriptionStringInput | null,
  phoneNumber?: ModelSubscriptionStringInput | null,
  primary?: ModelSubscriptionBooleanInput | null,
  addressType?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionAddressBookFilterInput | null > | null,
  or?: Array< ModelSubscriptionAddressBookFilterInput | null > | null,
};

export type ModelSubscriptionIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionBooleanInput = {
  ne?: boolean | null,
  eq?: boolean | null,
};

export type CreateAddressBookMutationVariables = {
  input: CreateAddressBookInput,
  condition?: ModelAddressBookConditionInput | null,
};

export type CreateAddressBookMutation = {
  createAddressBook?:  {
    __typename: "AddressBook",
    id: string,
    name: string,
    address?: string | null,
    city?: string | null,
    state?: string | null,
    country?: string | null,
    zipCode?: string | null,
    phoneNumber?: string | null,
    user?: string | null,
    primary?: boolean | null,
    addressType?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateAddressBookMutationVariables = {
  input: UpdateAddressBookInput,
  condition?: ModelAddressBookConditionInput | null,
};

export type UpdateAddressBookMutation = {
  updateAddressBook?:  {
    __typename: "AddressBook",
    id: string,
    name: string,
    address?: string | null,
    city?: string | null,
    state?: string | null,
    country?: string | null,
    zipCode?: string | null,
    phoneNumber?: string | null,
    user?: string | null,
    primary?: boolean | null,
    addressType?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteAddressBookMutationVariables = {
  input: DeleteAddressBookInput,
  condition?: ModelAddressBookConditionInput | null,
};

export type DeleteAddressBookMutation = {
  deleteAddressBook?:  {
    __typename: "AddressBook",
    id: string,
    name: string,
    address?: string | null,
    city?: string | null,
    state?: string | null,
    country?: string | null,
    zipCode?: string | null,
    phoneNumber?: string | null,
    user?: string | null,
    primary?: boolean | null,
    addressType?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type GetAddressBookQueryVariables = {
  id: string,
};

export type GetAddressBookQuery = {
  getAddressBook?:  {
    __typename: "AddressBook",
    id: string,
    name: string,
    address?: string | null,
    city?: string | null,
    state?: string | null,
    country?: string | null,
    zipCode?: string | null,
    phoneNumber?: string | null,
    user?: string | null,
    primary?: boolean | null,
    addressType?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListAddressBooksQueryVariables = {
  filter?: ModelAddressBookFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListAddressBooksQuery = {
  listAddressBooks?:  {
    __typename: "ModelAddressBookConnection",
    items:  Array< {
      __typename: "AddressBook",
      id: string,
      name: string,
      address?: string | null,
      city?: string | null,
      state?: string | null,
      country?: string | null,
      zipCode?: string | null,
      phoneNumber?: string | null,
      user?: string | null,
      primary?: boolean | null,
      addressType?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type OnCreateAddressBookSubscriptionVariables = {
  filter?: ModelSubscriptionAddressBookFilterInput | null,
  user?: string | null,
};

export type OnCreateAddressBookSubscription = {
  onCreateAddressBook?:  {
    __typename: "AddressBook",
    id: string,
    name: string,
    address?: string | null,
    city?: string | null,
    state?: string | null,
    country?: string | null,
    zipCode?: string | null,
    phoneNumber?: string | null,
    user?: string | null,
    primary?: boolean | null,
    addressType?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateAddressBookSubscriptionVariables = {
  filter?: ModelSubscriptionAddressBookFilterInput | null,
  user?: string | null,
};

export type OnUpdateAddressBookSubscription = {
  onUpdateAddressBook?:  {
    __typename: "AddressBook",
    id: string,
    name: string,
    address?: string | null,
    city?: string | null,
    state?: string | null,
    country?: string | null,
    zipCode?: string | null,
    phoneNumber?: string | null,
    user?: string | null,
    primary?: boolean | null,
    addressType?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteAddressBookSubscriptionVariables = {
  filter?: ModelSubscriptionAddressBookFilterInput | null,
  user?: string | null,
};

export type OnDeleteAddressBookSubscription = {
  onDeleteAddressBook?:  {
    __typename: "AddressBook",
    id: string,
    name: string,
    address?: string | null,
    city?: string | null,
    state?: string | null,
    country?: string | null,
    zipCode?: string | null,
    phoneNumber?: string | null,
    user?: string | null,
    primary?: boolean | null,
    addressType?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};
