/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateAddressBook = /* GraphQL */ `
  subscription OnCreateAddressBook(
    $filter: ModelSubscriptionAddressBookFilterInput
    $user: String
  ) {
    onCreateAddressBook(filter: $filter, user: $user) {
      id
      name
      address
      city
      state
      country
      zipCode
      phoneNumber
      user
      primary
      addressType
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateAddressBook = /* GraphQL */ `
  subscription OnUpdateAddressBook(
    $filter: ModelSubscriptionAddressBookFilterInput
    $user: String
  ) {
    onUpdateAddressBook(filter: $filter, user: $user) {
      id
      name
      address
      city
      state
      country
      zipCode
      phoneNumber
      user
      primary
      addressType
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteAddressBook = /* GraphQL */ `
  subscription OnDeleteAddressBook(
    $filter: ModelSubscriptionAddressBookFilterInput
    $user: String
  ) {
    onDeleteAddressBook(filter: $filter, user: $user) {
      id
      name
      address
      city
      state
      country
      zipCode
      phoneNumber
      user
      primary
      addressType
      createdAt
      updatedAt
      __typename
    }
  }
`;
