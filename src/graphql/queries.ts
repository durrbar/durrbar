/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getAddressBook = /* GraphQL */ `
  query GetAddressBook($id: ID!) {
    getAddressBook(id: $id) {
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
export const listAddressBooks = /* GraphQL */ `
  query ListAddressBooks(
    $filter: ModelAddressBookFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listAddressBooks(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
