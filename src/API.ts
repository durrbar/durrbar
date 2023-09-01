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

export type CreateUserInput = {
  id?: string | null,
  name?: FullNameInput | null,
  city?: string | null,
  role?: string | null,
  email?: string | null,
  state?: string | null,
  status?: string | null,
  address?: string | null,
  country?: string | null,
  zipCode?: string | null,
  company?: string | null,
  avatarUrl?: string | null,
  phoneNumber?: string | null,
  isVerified?: string | null,
};

export type FullNameInput = {
  given_name?: string | null,
  family_name?: string | null,
};

export type ModelUserConditionInput = {
  city?: ModelStringInput | null,
  role?: ModelStringInput | null,
  email?: ModelStringInput | null,
  state?: ModelStringInput | null,
  status?: ModelStringInput | null,
  address?: ModelStringInput | null,
  country?: ModelStringInput | null,
  zipCode?: ModelStringInput | null,
  company?: ModelStringInput | null,
  avatarUrl?: ModelStringInput | null,
  phoneNumber?: ModelStringInput | null,
  isVerified?: ModelStringInput | null,
  and?: Array< ModelUserConditionInput | null > | null,
  or?: Array< ModelUserConditionInput | null > | null,
  not?: ModelUserConditionInput | null,
};

export type User = {
  __typename: "User",
  id: string,
  name?: FullName | null,
  city?: string | null,
  role?: string | null,
  email?: string | null,
  state?: string | null,
  status?: string | null,
  address?: string | null,
  country?: string | null,
  zipCode?: string | null,
  company?: string | null,
  avatarUrl?: string | null,
  phoneNumber?: string | null,
  isVerified?: string | null,
  createdAt: string,
  updatedAt: string,
};

export type FullName = {
  __typename: "FullName",
  given_name?: string | null,
  family_name?: string | null,
};

export type UpdateUserInput = {
  id: string,
  name?: FullNameInput | null,
  city?: string | null,
  role?: string | null,
  email?: string | null,
  state?: string | null,
  status?: string | null,
  address?: string | null,
  country?: string | null,
  zipCode?: string | null,
  company?: string | null,
  avatarUrl?: string | null,
  phoneNumber?: string | null,
  isVerified?: string | null,
};

export type DeleteUserInput = {
  id: string,
};

export type CreateProductReviewInput = {
  id?: string | null,
  rating?: number | null,
  comment?: string | null,
  helpful?: number | null,
  isPurchased?: boolean | null,
  attachments?: Array< string | null > | null,
  postedAt?: number | null,
  productID: string,
  productReviewReviewUserId?: string | null,
};

export type ModelProductReviewConditionInput = {
  rating?: ModelFloatInput | null,
  comment?: ModelStringInput | null,
  helpful?: ModelIntInput | null,
  isPurchased?: ModelBooleanInput | null,
  attachments?: ModelStringInput | null,
  postedAt?: ModelIntInput | null,
  productID?: ModelIDInput | null,
  and?: Array< ModelProductReviewConditionInput | null > | null,
  or?: Array< ModelProductReviewConditionInput | null > | null,
  not?: ModelProductReviewConditionInput | null,
  productReviewReviewUserId?: ModelIDInput | null,
};

export type ModelFloatInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
};

export type ModelIntInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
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

export type ProductReview = {
  __typename: "ProductReview",
  id: string,
  rating?: number | null,
  comment?: string | null,
  helpful?: number | null,
  isPurchased?: boolean | null,
  attachments?: Array< string | null > | null,
  postedAt?: number | null,
  productID: string,
  ReviewUser?: User | null,
  createdAt: string,
  updatedAt: string,
  productReviewReviewUserId?: string | null,
  owner?: string | null,
};

export type UpdateProductReviewInput = {
  id: string,
  rating?: number | null,
  comment?: string | null,
  helpful?: number | null,
  isPurchased?: boolean | null,
  attachments?: Array< string | null > | null,
  postedAt?: number | null,
  productID?: string | null,
  productReviewReviewUserId?: string | null,
};

export type DeleteProductReviewInput = {
  id: string,
};

export type CreateProductInput = {
  id?: string | null,
  sku?: string | null,
  name?: string | null,
  code?: string | null,
  price?: string | null,
  taxes?: string | null,
  tags?: Array< string | null > | null,
  gender?: string | null,
  sizes?: Array< string | null > | null,
  publish?: string | null,
  coverUrl?: string | null,
  images: Array< string | null >,
  colors: Array< string >,
  quantity?: number | null,
  category?: string | null,
  available?: number | null,
  totalSold?: number | null,
  description?: string | null,
  totalRatings?: number | null,
  totalReviews?: number | null,
  inventoryType?: string | null,
  subDescription?: string | null,
  priceSale?: number | null,
  ratings?: Array< RetingsJSONInput | null > | null,
  saleLabel?: SaleLabelJSONInput | null,
  newLabel?: NewLabelJSONInput | null,
};

export type RetingsJSONInput = {
  name?: string | null,
  starCount?: string | null,
  reviewCount?: string | null,
};

export type SaleLabelJSONInput = {
  enabled?: boolean | null,
  content?: string | null,
};

export type NewLabelJSONInput = {
  enabled?: boolean | null,
  content?: string | null,
};

export type ModelProductConditionInput = {
  sku?: ModelStringInput | null,
  name?: ModelStringInput | null,
  code?: ModelStringInput | null,
  price?: ModelStringInput | null,
  taxes?: ModelStringInput | null,
  tags?: ModelStringInput | null,
  gender?: ModelStringInput | null,
  sizes?: ModelStringInput | null,
  publish?: ModelStringInput | null,
  coverUrl?: ModelStringInput | null,
  images?: ModelStringInput | null,
  colors?: ModelStringInput | null,
  quantity?: ModelIntInput | null,
  category?: ModelStringInput | null,
  available?: ModelIntInput | null,
  totalSold?: ModelIntInput | null,
  description?: ModelStringInput | null,
  totalRatings?: ModelIntInput | null,
  totalReviews?: ModelIntInput | null,
  inventoryType?: ModelStringInput | null,
  subDescription?: ModelStringInput | null,
  priceSale?: ModelIntInput | null,
  and?: Array< ModelProductConditionInput | null > | null,
  or?: Array< ModelProductConditionInput | null > | null,
  not?: ModelProductConditionInput | null,
};

export type Product = {
  __typename: "Product",
  id: string,
  sku?: string | null,
  name?: string | null,
  code?: string | null,
  price?: string | null,
  taxes?: string | null,
  tags?: Array< string | null > | null,
  gender?: string | null,
  sizes?: Array< string | null > | null,
  publish?: string | null,
  coverUrl?: string | null,
  images: Array< string | null >,
  colors: Array< string >,
  quantity?: number | null,
  category?: string | null,
  available?: number | null,
  totalSold?: number | null,
  description?: string | null,
  totalRatings?: number | null,
  totalReviews?: number | null,
  inventoryType?: string | null,
  subDescription?: string | null,
  priceSale?: number | null,
  ratings?:  Array<RetingsJSON | null > | null,
  saleLabel?: SaleLabelJSON | null,
  newLabel?: NewLabelJSON | null,
  ProductReviews?: ModelProductReviewConnection | null,
  createdAt: string,
  updatedAt: string,
  owner?: string | null,
};

export type RetingsJSON = {
  __typename: "RetingsJSON",
  name?: string | null,
  starCount?: string | null,
  reviewCount?: string | null,
};

export type SaleLabelJSON = {
  __typename: "SaleLabelJSON",
  enabled?: boolean | null,
  content?: string | null,
};

export type NewLabelJSON = {
  __typename: "NewLabelJSON",
  enabled?: boolean | null,
  content?: string | null,
};

export type ModelProductReviewConnection = {
  __typename: "ModelProductReviewConnection",
  items:  Array<ProductReview | null >,
  nextToken?: string | null,
};

export type UpdateProductInput = {
  id: string,
  sku?: string | null,
  name?: string | null,
  code?: string | null,
  price?: string | null,
  taxes?: string | null,
  tags?: Array< string | null > | null,
  gender?: string | null,
  sizes?: Array< string | null > | null,
  publish?: string | null,
  coverUrl?: string | null,
  images?: Array< string | null > | null,
  colors?: Array< string > | null,
  quantity?: number | null,
  category?: string | null,
  available?: number | null,
  totalSold?: number | null,
  description?: string | null,
  totalRatings?: number | null,
  totalReviews?: number | null,
  inventoryType?: string | null,
  subDescription?: string | null,
  priceSale?: number | null,
  ratings?: Array< RetingsJSONInput | null > | null,
  saleLabel?: SaleLabelJSONInput | null,
  newLabel?: NewLabelJSONInput | null,
};

export type DeleteProductInput = {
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

export type ModelAddressBookConnection = {
  __typename: "ModelAddressBookConnection",
  items:  Array<AddressBook | null >,
  nextToken?: string | null,
};

export type ModelUserFilterInput = {
  id?: ModelIDInput | null,
  city?: ModelStringInput | null,
  role?: ModelStringInput | null,
  email?: ModelStringInput | null,
  state?: ModelStringInput | null,
  status?: ModelStringInput | null,
  address?: ModelStringInput | null,
  country?: ModelStringInput | null,
  zipCode?: ModelStringInput | null,
  company?: ModelStringInput | null,
  avatarUrl?: ModelStringInput | null,
  phoneNumber?: ModelStringInput | null,
  isVerified?: ModelStringInput | null,
  and?: Array< ModelUserFilterInput | null > | null,
  or?: Array< ModelUserFilterInput | null > | null,
  not?: ModelUserFilterInput | null,
};

export type ModelUserConnection = {
  __typename: "ModelUserConnection",
  items:  Array<User | null >,
  nextToken?: string | null,
};

export type ModelProductReviewFilterInput = {
  id?: ModelIDInput | null,
  rating?: ModelFloatInput | null,
  comment?: ModelStringInput | null,
  helpful?: ModelIntInput | null,
  isPurchased?: ModelBooleanInput | null,
  attachments?: ModelStringInput | null,
  postedAt?: ModelIntInput | null,
  productID?: ModelIDInput | null,
  and?: Array< ModelProductReviewFilterInput | null > | null,
  or?: Array< ModelProductReviewFilterInput | null > | null,
  not?: ModelProductReviewFilterInput | null,
  productReviewReviewUserId?: ModelIDInput | null,
};

export enum ModelSortDirection {
  ASC = "ASC",
  DESC = "DESC",
}


export type ModelProductFilterInput = {
  id?: ModelIDInput | null,
  sku?: ModelStringInput | null,
  name?: ModelStringInput | null,
  code?: ModelStringInput | null,
  price?: ModelStringInput | null,
  taxes?: ModelStringInput | null,
  tags?: ModelStringInput | null,
  gender?: ModelStringInput | null,
  sizes?: ModelStringInput | null,
  publish?: ModelStringInput | null,
  coverUrl?: ModelStringInput | null,
  images?: ModelStringInput | null,
  colors?: ModelStringInput | null,
  quantity?: ModelIntInput | null,
  category?: ModelStringInput | null,
  available?: ModelIntInput | null,
  totalSold?: ModelIntInput | null,
  description?: ModelStringInput | null,
  totalRatings?: ModelIntInput | null,
  totalReviews?: ModelIntInput | null,
  inventoryType?: ModelStringInput | null,
  subDescription?: ModelStringInput | null,
  priceSale?: ModelIntInput | null,
  and?: Array< ModelProductFilterInput | null > | null,
  or?: Array< ModelProductFilterInput | null > | null,
  not?: ModelProductFilterInput | null,
};

export type ModelProductConnection = {
  __typename: "ModelProductConnection",
  items:  Array<Product | null >,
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

export type ModelSubscriptionUserFilterInput = {
  city?: ModelSubscriptionStringInput | null,
  role?: ModelSubscriptionStringInput | null,
  email?: ModelSubscriptionStringInput | null,
  state?: ModelSubscriptionStringInput | null,
  status?: ModelSubscriptionStringInput | null,
  address?: ModelSubscriptionStringInput | null,
  country?: ModelSubscriptionStringInput | null,
  zipCode?: ModelSubscriptionStringInput | null,
  company?: ModelSubscriptionStringInput | null,
  avatarUrl?: ModelSubscriptionStringInput | null,
  phoneNumber?: ModelSubscriptionStringInput | null,
  isVerified?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionUserFilterInput | null > | null,
  or?: Array< ModelSubscriptionUserFilterInput | null > | null,
};

export type ModelSubscriptionProductReviewFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  rating?: ModelSubscriptionFloatInput | null,
  comment?: ModelSubscriptionStringInput | null,
  helpful?: ModelSubscriptionIntInput | null,
  isPurchased?: ModelSubscriptionBooleanInput | null,
  attachments?: ModelSubscriptionStringInput | null,
  postedAt?: ModelSubscriptionIntInput | null,
  productID?: ModelSubscriptionIDInput | null,
  and?: Array< ModelSubscriptionProductReviewFilterInput | null > | null,
  or?: Array< ModelSubscriptionProductReviewFilterInput | null > | null,
};

export type ModelSubscriptionFloatInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  in?: Array< number | null > | null,
  notIn?: Array< number | null > | null,
};

export type ModelSubscriptionIntInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  in?: Array< number | null > | null,
  notIn?: Array< number | null > | null,
};

export type ModelSubscriptionProductFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  sku?: ModelSubscriptionStringInput | null,
  name?: ModelSubscriptionStringInput | null,
  code?: ModelSubscriptionStringInput | null,
  price?: ModelSubscriptionStringInput | null,
  taxes?: ModelSubscriptionStringInput | null,
  tags?: ModelSubscriptionStringInput | null,
  gender?: ModelSubscriptionStringInput | null,
  sizes?: ModelSubscriptionStringInput | null,
  publish?: ModelSubscriptionStringInput | null,
  coverUrl?: ModelSubscriptionStringInput | null,
  images?: ModelSubscriptionStringInput | null,
  colors?: ModelSubscriptionStringInput | null,
  quantity?: ModelSubscriptionIntInput | null,
  category?: ModelSubscriptionStringInput | null,
  available?: ModelSubscriptionIntInput | null,
  totalSold?: ModelSubscriptionIntInput | null,
  description?: ModelSubscriptionStringInput | null,
  totalRatings?: ModelSubscriptionIntInput | null,
  totalReviews?: ModelSubscriptionIntInput | null,
  inventoryType?: ModelSubscriptionStringInput | null,
  subDescription?: ModelSubscriptionStringInput | null,
  priceSale?: ModelSubscriptionIntInput | null,
  and?: Array< ModelSubscriptionProductFilterInput | null > | null,
  or?: Array< ModelSubscriptionProductFilterInput | null > | null,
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

export type CreateUserMutationVariables = {
  input: CreateUserInput,
  condition?: ModelUserConditionInput | null,
};

export type CreateUserMutation = {
  createUser?:  {
    __typename: "User",
    id: string,
    name?:  {
      __typename: "FullName",
      given_name?: string | null,
      family_name?: string | null,
    } | null,
    city?: string | null,
    role?: string | null,
    email?: string | null,
    state?: string | null,
    status?: string | null,
    address?: string | null,
    country?: string | null,
    zipCode?: string | null,
    company?: string | null,
    avatarUrl?: string | null,
    phoneNumber?: string | null,
    isVerified?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateUserMutationVariables = {
  input: UpdateUserInput,
  condition?: ModelUserConditionInput | null,
};

export type UpdateUserMutation = {
  updateUser?:  {
    __typename: "User",
    id: string,
    name?:  {
      __typename: "FullName",
      given_name?: string | null,
      family_name?: string | null,
    } | null,
    city?: string | null,
    role?: string | null,
    email?: string | null,
    state?: string | null,
    status?: string | null,
    address?: string | null,
    country?: string | null,
    zipCode?: string | null,
    company?: string | null,
    avatarUrl?: string | null,
    phoneNumber?: string | null,
    isVerified?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteUserMutationVariables = {
  input: DeleteUserInput,
  condition?: ModelUserConditionInput | null,
};

export type DeleteUserMutation = {
  deleteUser?:  {
    __typename: "User",
    id: string,
    name?:  {
      __typename: "FullName",
      given_name?: string | null,
      family_name?: string | null,
    } | null,
    city?: string | null,
    role?: string | null,
    email?: string | null,
    state?: string | null,
    status?: string | null,
    address?: string | null,
    country?: string | null,
    zipCode?: string | null,
    company?: string | null,
    avatarUrl?: string | null,
    phoneNumber?: string | null,
    isVerified?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateProductReviewMutationVariables = {
  input: CreateProductReviewInput,
  condition?: ModelProductReviewConditionInput | null,
};

export type CreateProductReviewMutation = {
  createProductReview?:  {
    __typename: "ProductReview",
    id: string,
    rating?: number | null,
    comment?: string | null,
    helpful?: number | null,
    isPurchased?: boolean | null,
    attachments?: Array< string | null > | null,
    postedAt?: number | null,
    productID: string,
    ReviewUser?:  {
      __typename: "User",
      id: string,
      name?:  {
        __typename: "FullName",
        given_name?: string | null,
        family_name?: string | null,
      } | null,
      city?: string | null,
      role?: string | null,
      email?: string | null,
      state?: string | null,
      status?: string | null,
      address?: string | null,
      country?: string | null,
      zipCode?: string | null,
      company?: string | null,
      avatarUrl?: string | null,
      phoneNumber?: string | null,
      isVerified?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productReviewReviewUserId?: string | null,
    owner?: string | null,
  } | null,
};

export type UpdateProductReviewMutationVariables = {
  input: UpdateProductReviewInput,
  condition?: ModelProductReviewConditionInput | null,
};

export type UpdateProductReviewMutation = {
  updateProductReview?:  {
    __typename: "ProductReview",
    id: string,
    rating?: number | null,
    comment?: string | null,
    helpful?: number | null,
    isPurchased?: boolean | null,
    attachments?: Array< string | null > | null,
    postedAt?: number | null,
    productID: string,
    ReviewUser?:  {
      __typename: "User",
      id: string,
      name?:  {
        __typename: "FullName",
        given_name?: string | null,
        family_name?: string | null,
      } | null,
      city?: string | null,
      role?: string | null,
      email?: string | null,
      state?: string | null,
      status?: string | null,
      address?: string | null,
      country?: string | null,
      zipCode?: string | null,
      company?: string | null,
      avatarUrl?: string | null,
      phoneNumber?: string | null,
      isVerified?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productReviewReviewUserId?: string | null,
    owner?: string | null,
  } | null,
};

export type DeleteProductReviewMutationVariables = {
  input: DeleteProductReviewInput,
  condition?: ModelProductReviewConditionInput | null,
};

export type DeleteProductReviewMutation = {
  deleteProductReview?:  {
    __typename: "ProductReview",
    id: string,
    rating?: number | null,
    comment?: string | null,
    helpful?: number | null,
    isPurchased?: boolean | null,
    attachments?: Array< string | null > | null,
    postedAt?: number | null,
    productID: string,
    ReviewUser?:  {
      __typename: "User",
      id: string,
      name?:  {
        __typename: "FullName",
        given_name?: string | null,
        family_name?: string | null,
      } | null,
      city?: string | null,
      role?: string | null,
      email?: string | null,
      state?: string | null,
      status?: string | null,
      address?: string | null,
      country?: string | null,
      zipCode?: string | null,
      company?: string | null,
      avatarUrl?: string | null,
      phoneNumber?: string | null,
      isVerified?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productReviewReviewUserId?: string | null,
    owner?: string | null,
  } | null,
};

export type CreateProductMutationVariables = {
  input: CreateProductInput,
  condition?: ModelProductConditionInput | null,
};

export type CreateProductMutation = {
  createProduct?:  {
    __typename: "Product",
    id: string,
    sku?: string | null,
    name?: string | null,
    code?: string | null,
    price?: string | null,
    taxes?: string | null,
    tags?: Array< string | null > | null,
    gender?: string | null,
    sizes?: Array< string | null > | null,
    publish?: string | null,
    coverUrl?: string | null,
    images: Array< string | null >,
    colors: Array< string >,
    quantity?: number | null,
    category?: string | null,
    available?: number | null,
    totalSold?: number | null,
    description?: string | null,
    totalRatings?: number | null,
    totalReviews?: number | null,
    inventoryType?: string | null,
    subDescription?: string | null,
    priceSale?: number | null,
    ratings?:  Array< {
      __typename: "RetingsJSON",
      name?: string | null,
      starCount?: string | null,
      reviewCount?: string | null,
    } | null > | null,
    saleLabel?:  {
      __typename: "SaleLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    newLabel?:  {
      __typename: "NewLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    ProductReviews?:  {
      __typename: "ModelProductReviewConnection",
      items:  Array< {
        __typename: "ProductReview",
        id: string,
        rating?: number | null,
        comment?: string | null,
        helpful?: number | null,
        isPurchased?: boolean | null,
        attachments?: Array< string | null > | null,
        postedAt?: number | null,
        productID: string,
        createdAt: string,
        updatedAt: string,
        productReviewReviewUserId?: string | null,
        owner?: string | null,
      } | null >,
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    owner?: string | null,
  } | null,
};

export type UpdateProductMutationVariables = {
  input: UpdateProductInput,
  condition?: ModelProductConditionInput | null,
};

export type UpdateProductMutation = {
  updateProduct?:  {
    __typename: "Product",
    id: string,
    sku?: string | null,
    name?: string | null,
    code?: string | null,
    price?: string | null,
    taxes?: string | null,
    tags?: Array< string | null > | null,
    gender?: string | null,
    sizes?: Array< string | null > | null,
    publish?: string | null,
    coverUrl?: string | null,
    images: Array< string | null >,
    colors: Array< string >,
    quantity?: number | null,
    category?: string | null,
    available?: number | null,
    totalSold?: number | null,
    description?: string | null,
    totalRatings?: number | null,
    totalReviews?: number | null,
    inventoryType?: string | null,
    subDescription?: string | null,
    priceSale?: number | null,
    ratings?:  Array< {
      __typename: "RetingsJSON",
      name?: string | null,
      starCount?: string | null,
      reviewCount?: string | null,
    } | null > | null,
    saleLabel?:  {
      __typename: "SaleLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    newLabel?:  {
      __typename: "NewLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    ProductReviews?:  {
      __typename: "ModelProductReviewConnection",
      items:  Array< {
        __typename: "ProductReview",
        id: string,
        rating?: number | null,
        comment?: string | null,
        helpful?: number | null,
        isPurchased?: boolean | null,
        attachments?: Array< string | null > | null,
        postedAt?: number | null,
        productID: string,
        createdAt: string,
        updatedAt: string,
        productReviewReviewUserId?: string | null,
        owner?: string | null,
      } | null >,
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    owner?: string | null,
  } | null,
};

export type DeleteProductMutationVariables = {
  input: DeleteProductInput,
  condition?: ModelProductConditionInput | null,
};

export type DeleteProductMutation = {
  deleteProduct?:  {
    __typename: "Product",
    id: string,
    sku?: string | null,
    name?: string | null,
    code?: string | null,
    price?: string | null,
    taxes?: string | null,
    tags?: Array< string | null > | null,
    gender?: string | null,
    sizes?: Array< string | null > | null,
    publish?: string | null,
    coverUrl?: string | null,
    images: Array< string | null >,
    colors: Array< string >,
    quantity?: number | null,
    category?: string | null,
    available?: number | null,
    totalSold?: number | null,
    description?: string | null,
    totalRatings?: number | null,
    totalReviews?: number | null,
    inventoryType?: string | null,
    subDescription?: string | null,
    priceSale?: number | null,
    ratings?:  Array< {
      __typename: "RetingsJSON",
      name?: string | null,
      starCount?: string | null,
      reviewCount?: string | null,
    } | null > | null,
    saleLabel?:  {
      __typename: "SaleLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    newLabel?:  {
      __typename: "NewLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    ProductReviews?:  {
      __typename: "ModelProductReviewConnection",
      items:  Array< {
        __typename: "ProductReview",
        id: string,
        rating?: number | null,
        comment?: string | null,
        helpful?: number | null,
        isPurchased?: boolean | null,
        attachments?: Array< string | null > | null,
        postedAt?: number | null,
        productID: string,
        createdAt: string,
        updatedAt: string,
        productReviewReviewUserId?: string | null,
        owner?: string | null,
      } | null >,
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    owner?: string | null,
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

export type GetUserQueryVariables = {
  id: string,
};

export type GetUserQuery = {
  getUser?:  {
    __typename: "User",
    id: string,
    name?:  {
      __typename: "FullName",
      given_name?: string | null,
      family_name?: string | null,
    } | null,
    city?: string | null,
    role?: string | null,
    email?: string | null,
    state?: string | null,
    status?: string | null,
    address?: string | null,
    country?: string | null,
    zipCode?: string | null,
    company?: string | null,
    avatarUrl?: string | null,
    phoneNumber?: string | null,
    isVerified?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListUsersQueryVariables = {
  filter?: ModelUserFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListUsersQuery = {
  listUsers?:  {
    __typename: "ModelUserConnection",
    items:  Array< {
      __typename: "User",
      id: string,
      name?:  {
        __typename: "FullName",
        given_name?: string | null,
        family_name?: string | null,
      } | null,
      city?: string | null,
      role?: string | null,
      email?: string | null,
      state?: string | null,
      status?: string | null,
      address?: string | null,
      country?: string | null,
      zipCode?: string | null,
      company?: string | null,
      avatarUrl?: string | null,
      phoneNumber?: string | null,
      isVerified?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetProductReviewQueryVariables = {
  id: string,
};

export type GetProductReviewQuery = {
  getProductReview?:  {
    __typename: "ProductReview",
    id: string,
    rating?: number | null,
    comment?: string | null,
    helpful?: number | null,
    isPurchased?: boolean | null,
    attachments?: Array< string | null > | null,
    postedAt?: number | null,
    productID: string,
    ReviewUser?:  {
      __typename: "User",
      id: string,
      name?:  {
        __typename: "FullName",
        given_name?: string | null,
        family_name?: string | null,
      } | null,
      city?: string | null,
      role?: string | null,
      email?: string | null,
      state?: string | null,
      status?: string | null,
      address?: string | null,
      country?: string | null,
      zipCode?: string | null,
      company?: string | null,
      avatarUrl?: string | null,
      phoneNumber?: string | null,
      isVerified?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productReviewReviewUserId?: string | null,
    owner?: string | null,
  } | null,
};

export type ListProductReviewsQueryVariables = {
  filter?: ModelProductReviewFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListProductReviewsQuery = {
  listProductReviews?:  {
    __typename: "ModelProductReviewConnection",
    items:  Array< {
      __typename: "ProductReview",
      id: string,
      rating?: number | null,
      comment?: string | null,
      helpful?: number | null,
      isPurchased?: boolean | null,
      attachments?: Array< string | null > | null,
      postedAt?: number | null,
      productID: string,
      ReviewUser?:  {
        __typename: "User",
        id: string,
        city?: string | null,
        role?: string | null,
        email?: string | null,
        state?: string | null,
        status?: string | null,
        address?: string | null,
        country?: string | null,
        zipCode?: string | null,
        company?: string | null,
        avatarUrl?: string | null,
        phoneNumber?: string | null,
        isVerified?: string | null,
        createdAt: string,
        updatedAt: string,
      } | null,
      createdAt: string,
      updatedAt: string,
      productReviewReviewUserId?: string | null,
      owner?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type ProductReviewsByProductIDQueryVariables = {
  productID: string,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelProductReviewFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ProductReviewsByProductIDQuery = {
  productReviewsByProductID?:  {
    __typename: "ModelProductReviewConnection",
    items:  Array< {
      __typename: "ProductReview",
      id: string,
      rating?: number | null,
      comment?: string | null,
      helpful?: number | null,
      isPurchased?: boolean | null,
      attachments?: Array< string | null > | null,
      postedAt?: number | null,
      productID: string,
      ReviewUser?:  {
        __typename: "User",
        id: string,
        city?: string | null,
        role?: string | null,
        email?: string | null,
        state?: string | null,
        status?: string | null,
        address?: string | null,
        country?: string | null,
        zipCode?: string | null,
        company?: string | null,
        avatarUrl?: string | null,
        phoneNumber?: string | null,
        isVerified?: string | null,
        createdAt: string,
        updatedAt: string,
      } | null,
      createdAt: string,
      updatedAt: string,
      productReviewReviewUserId?: string | null,
      owner?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetProductQueryVariables = {
  id: string,
};

export type GetProductQuery = {
  getProduct?:  {
    __typename: "Product",
    id: string,
    sku?: string | null,
    name?: string | null,
    code?: string | null,
    price?: string | null,
    taxes?: string | null,
    tags?: Array< string | null > | null,
    gender?: string | null,
    sizes?: Array< string | null > | null,
    publish?: string | null,
    coverUrl?: string | null,
    images: Array< string | null >,
    colors: Array< string >,
    quantity?: number | null,
    category?: string | null,
    available?: number | null,
    totalSold?: number | null,
    description?: string | null,
    totalRatings?: number | null,
    totalReviews?: number | null,
    inventoryType?: string | null,
    subDescription?: string | null,
    priceSale?: number | null,
    ratings?:  Array< {
      __typename: "RetingsJSON",
      name?: string | null,
      starCount?: string | null,
      reviewCount?: string | null,
    } | null > | null,
    saleLabel?:  {
      __typename: "SaleLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    newLabel?:  {
      __typename: "NewLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    ProductReviews?:  {
      __typename: "ModelProductReviewConnection",
      items:  Array< {
        __typename: "ProductReview",
        id: string,
        rating?: number | null,
        comment?: string | null,
        helpful?: number | null,
        isPurchased?: boolean | null,
        attachments?: Array< string | null > | null,
        postedAt?: number | null,
        productID: string,
        createdAt: string,
        updatedAt: string,
        productReviewReviewUserId?: string | null,
        owner?: string | null,
      } | null >,
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    owner?: string | null,
  } | null,
};

export type ListProductsQueryVariables = {
  filter?: ModelProductFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListProductsQuery = {
  listProducts?:  {
    __typename: "ModelProductConnection",
    items:  Array< {
      __typename: "Product",
      id: string,
      sku?: string | null,
      name?: string | null,
      code?: string | null,
      price?: string | null,
      taxes?: string | null,
      tags?: Array< string | null > | null,
      gender?: string | null,
      sizes?: Array< string | null > | null,
      publish?: string | null,
      coverUrl?: string | null,
      images: Array< string | null >,
      colors: Array< string >,
      quantity?: number | null,
      category?: string | null,
      available?: number | null,
      totalSold?: number | null,
      description?: string | null,
      totalRatings?: number | null,
      totalReviews?: number | null,
      inventoryType?: string | null,
      subDescription?: string | null,
      priceSale?: number | null,
      ratings?:  Array< {
        __typename: "RetingsJSON",
        name?: string | null,
        starCount?: string | null,
        reviewCount?: string | null,
      } | null > | null,
      saleLabel?:  {
        __typename: "SaleLabelJSON",
        enabled?: boolean | null,
        content?: string | null,
      } | null,
      newLabel?:  {
        __typename: "NewLabelJSON",
        enabled?: boolean | null,
        content?: string | null,
      } | null,
      ProductReviews?:  {
        __typename: "ModelProductReviewConnection",
        nextToken?: string | null,
      } | null,
      createdAt: string,
      updatedAt: string,
      owner?: string | null,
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

export type OnCreateUserSubscriptionVariables = {
  filter?: ModelSubscriptionUserFilterInput | null,
  id?: string | null,
};

export type OnCreateUserSubscription = {
  onCreateUser?:  {
    __typename: "User",
    id: string,
    name?:  {
      __typename: "FullName",
      given_name?: string | null,
      family_name?: string | null,
    } | null,
    city?: string | null,
    role?: string | null,
    email?: string | null,
    state?: string | null,
    status?: string | null,
    address?: string | null,
    country?: string | null,
    zipCode?: string | null,
    company?: string | null,
    avatarUrl?: string | null,
    phoneNumber?: string | null,
    isVerified?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateUserSubscriptionVariables = {
  filter?: ModelSubscriptionUserFilterInput | null,
  id?: string | null,
};

export type OnUpdateUserSubscription = {
  onUpdateUser?:  {
    __typename: "User",
    id: string,
    name?:  {
      __typename: "FullName",
      given_name?: string | null,
      family_name?: string | null,
    } | null,
    city?: string | null,
    role?: string | null,
    email?: string | null,
    state?: string | null,
    status?: string | null,
    address?: string | null,
    country?: string | null,
    zipCode?: string | null,
    company?: string | null,
    avatarUrl?: string | null,
    phoneNumber?: string | null,
    isVerified?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteUserSubscriptionVariables = {
  filter?: ModelSubscriptionUserFilterInput | null,
  id?: string | null,
};

export type OnDeleteUserSubscription = {
  onDeleteUser?:  {
    __typename: "User",
    id: string,
    name?:  {
      __typename: "FullName",
      given_name?: string | null,
      family_name?: string | null,
    } | null,
    city?: string | null,
    role?: string | null,
    email?: string | null,
    state?: string | null,
    status?: string | null,
    address?: string | null,
    country?: string | null,
    zipCode?: string | null,
    company?: string | null,
    avatarUrl?: string | null,
    phoneNumber?: string | null,
    isVerified?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateProductReviewSubscriptionVariables = {
  filter?: ModelSubscriptionProductReviewFilterInput | null,
  owner?: string | null,
};

export type OnCreateProductReviewSubscription = {
  onCreateProductReview?:  {
    __typename: "ProductReview",
    id: string,
    rating?: number | null,
    comment?: string | null,
    helpful?: number | null,
    isPurchased?: boolean | null,
    attachments?: Array< string | null > | null,
    postedAt?: number | null,
    productID: string,
    ReviewUser?:  {
      __typename: "User",
      id: string,
      name?:  {
        __typename: "FullName",
        given_name?: string | null,
        family_name?: string | null,
      } | null,
      city?: string | null,
      role?: string | null,
      email?: string | null,
      state?: string | null,
      status?: string | null,
      address?: string | null,
      country?: string | null,
      zipCode?: string | null,
      company?: string | null,
      avatarUrl?: string | null,
      phoneNumber?: string | null,
      isVerified?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productReviewReviewUserId?: string | null,
    owner?: string | null,
  } | null,
};

export type OnUpdateProductReviewSubscriptionVariables = {
  filter?: ModelSubscriptionProductReviewFilterInput | null,
  owner?: string | null,
};

export type OnUpdateProductReviewSubscription = {
  onUpdateProductReview?:  {
    __typename: "ProductReview",
    id: string,
    rating?: number | null,
    comment?: string | null,
    helpful?: number | null,
    isPurchased?: boolean | null,
    attachments?: Array< string | null > | null,
    postedAt?: number | null,
    productID: string,
    ReviewUser?:  {
      __typename: "User",
      id: string,
      name?:  {
        __typename: "FullName",
        given_name?: string | null,
        family_name?: string | null,
      } | null,
      city?: string | null,
      role?: string | null,
      email?: string | null,
      state?: string | null,
      status?: string | null,
      address?: string | null,
      country?: string | null,
      zipCode?: string | null,
      company?: string | null,
      avatarUrl?: string | null,
      phoneNumber?: string | null,
      isVerified?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productReviewReviewUserId?: string | null,
    owner?: string | null,
  } | null,
};

export type OnDeleteProductReviewSubscriptionVariables = {
  filter?: ModelSubscriptionProductReviewFilterInput | null,
  owner?: string | null,
};

export type OnDeleteProductReviewSubscription = {
  onDeleteProductReview?:  {
    __typename: "ProductReview",
    id: string,
    rating?: number | null,
    comment?: string | null,
    helpful?: number | null,
    isPurchased?: boolean | null,
    attachments?: Array< string | null > | null,
    postedAt?: number | null,
    productID: string,
    ReviewUser?:  {
      __typename: "User",
      id: string,
      name?:  {
        __typename: "FullName",
        given_name?: string | null,
        family_name?: string | null,
      } | null,
      city?: string | null,
      role?: string | null,
      email?: string | null,
      state?: string | null,
      status?: string | null,
      address?: string | null,
      country?: string | null,
      zipCode?: string | null,
      company?: string | null,
      avatarUrl?: string | null,
      phoneNumber?: string | null,
      isVerified?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productReviewReviewUserId?: string | null,
    owner?: string | null,
  } | null,
};

export type OnCreateProductSubscriptionVariables = {
  filter?: ModelSubscriptionProductFilterInput | null,
  owner?: string | null,
};

export type OnCreateProductSubscription = {
  onCreateProduct?:  {
    __typename: "Product",
    id: string,
    sku?: string | null,
    name?: string | null,
    code?: string | null,
    price?: string | null,
    taxes?: string | null,
    tags?: Array< string | null > | null,
    gender?: string | null,
    sizes?: Array< string | null > | null,
    publish?: string | null,
    coverUrl?: string | null,
    images: Array< string | null >,
    colors: Array< string >,
    quantity?: number | null,
    category?: string | null,
    available?: number | null,
    totalSold?: number | null,
    description?: string | null,
    totalRatings?: number | null,
    totalReviews?: number | null,
    inventoryType?: string | null,
    subDescription?: string | null,
    priceSale?: number | null,
    ratings?:  Array< {
      __typename: "RetingsJSON",
      name?: string | null,
      starCount?: string | null,
      reviewCount?: string | null,
    } | null > | null,
    saleLabel?:  {
      __typename: "SaleLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    newLabel?:  {
      __typename: "NewLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    ProductReviews?:  {
      __typename: "ModelProductReviewConnection",
      items:  Array< {
        __typename: "ProductReview",
        id: string,
        rating?: number | null,
        comment?: string | null,
        helpful?: number | null,
        isPurchased?: boolean | null,
        attachments?: Array< string | null > | null,
        postedAt?: number | null,
        productID: string,
        createdAt: string,
        updatedAt: string,
        productReviewReviewUserId?: string | null,
        owner?: string | null,
      } | null >,
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    owner?: string | null,
  } | null,
};

export type OnUpdateProductSubscriptionVariables = {
  filter?: ModelSubscriptionProductFilterInput | null,
  owner?: string | null,
};

export type OnUpdateProductSubscription = {
  onUpdateProduct?:  {
    __typename: "Product",
    id: string,
    sku?: string | null,
    name?: string | null,
    code?: string | null,
    price?: string | null,
    taxes?: string | null,
    tags?: Array< string | null > | null,
    gender?: string | null,
    sizes?: Array< string | null > | null,
    publish?: string | null,
    coverUrl?: string | null,
    images: Array< string | null >,
    colors: Array< string >,
    quantity?: number | null,
    category?: string | null,
    available?: number | null,
    totalSold?: number | null,
    description?: string | null,
    totalRatings?: number | null,
    totalReviews?: number | null,
    inventoryType?: string | null,
    subDescription?: string | null,
    priceSale?: number | null,
    ratings?:  Array< {
      __typename: "RetingsJSON",
      name?: string | null,
      starCount?: string | null,
      reviewCount?: string | null,
    } | null > | null,
    saleLabel?:  {
      __typename: "SaleLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    newLabel?:  {
      __typename: "NewLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    ProductReviews?:  {
      __typename: "ModelProductReviewConnection",
      items:  Array< {
        __typename: "ProductReview",
        id: string,
        rating?: number | null,
        comment?: string | null,
        helpful?: number | null,
        isPurchased?: boolean | null,
        attachments?: Array< string | null > | null,
        postedAt?: number | null,
        productID: string,
        createdAt: string,
        updatedAt: string,
        productReviewReviewUserId?: string | null,
        owner?: string | null,
      } | null >,
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    owner?: string | null,
  } | null,
};

export type OnDeleteProductSubscriptionVariables = {
  filter?: ModelSubscriptionProductFilterInput | null,
  owner?: string | null,
};

export type OnDeleteProductSubscription = {
  onDeleteProduct?:  {
    __typename: "Product",
    id: string,
    sku?: string | null,
    name?: string | null,
    code?: string | null,
    price?: string | null,
    taxes?: string | null,
    tags?: Array< string | null > | null,
    gender?: string | null,
    sizes?: Array< string | null > | null,
    publish?: string | null,
    coverUrl?: string | null,
    images: Array< string | null >,
    colors: Array< string >,
    quantity?: number | null,
    category?: string | null,
    available?: number | null,
    totalSold?: number | null,
    description?: string | null,
    totalRatings?: number | null,
    totalReviews?: number | null,
    inventoryType?: string | null,
    subDescription?: string | null,
    priceSale?: number | null,
    ratings?:  Array< {
      __typename: "RetingsJSON",
      name?: string | null,
      starCount?: string | null,
      reviewCount?: string | null,
    } | null > | null,
    saleLabel?:  {
      __typename: "SaleLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    newLabel?:  {
      __typename: "NewLabelJSON",
      enabled?: boolean | null,
      content?: string | null,
    } | null,
    ProductReviews?:  {
      __typename: "ModelProductReviewConnection",
      items:  Array< {
        __typename: "ProductReview",
        id: string,
        rating?: number | null,
        comment?: string | null,
        helpful?: number | null,
        isPurchased?: boolean | null,
        attachments?: Array< string | null > | null,
        postedAt?: number | null,
        productID: string,
        createdAt: string,
        updatedAt: string,
        productReviewReviewUserId?: string | null,
        owner?: string | null,
      } | null >,
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    owner?: string | null,
  } | null,
};
