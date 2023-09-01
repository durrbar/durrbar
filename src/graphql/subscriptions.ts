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
export const onCreateUser = /* GraphQL */ `
  subscription OnCreateUser(
    $filter: ModelSubscriptionUserFilterInput
    $id: String
  ) {
    onCreateUser(filter: $filter, id: $id) {
      id
      name {
        given_name
        family_name
        __typename
      }
      city
      role
      email
      state
      status
      address
      country
      zipCode
      company
      avatarUrl
      phoneNumber
      isVerified
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateUser = /* GraphQL */ `
  subscription OnUpdateUser(
    $filter: ModelSubscriptionUserFilterInput
    $id: String
  ) {
    onUpdateUser(filter: $filter, id: $id) {
      id
      name {
        given_name
        family_name
        __typename
      }
      city
      role
      email
      state
      status
      address
      country
      zipCode
      company
      avatarUrl
      phoneNumber
      isVerified
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteUser = /* GraphQL */ `
  subscription OnDeleteUser(
    $filter: ModelSubscriptionUserFilterInput
    $id: String
  ) {
    onDeleteUser(filter: $filter, id: $id) {
      id
      name {
        given_name
        family_name
        __typename
      }
      city
      role
      email
      state
      status
      address
      country
      zipCode
      company
      avatarUrl
      phoneNumber
      isVerified
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateProductReview = /* GraphQL */ `
  subscription OnCreateProductReview(
    $filter: ModelSubscriptionProductReviewFilterInput
    $owner: String
  ) {
    onCreateProductReview(filter: $filter, owner: $owner) {
      id
      rating
      comment
      helpful
      isPurchased
      attachments
      postedAt
      productID
      ReviewUser {
        id
        name {
          given_name
          family_name
          __typename
        }
        city
        role
        email
        state
        status
        address
        country
        zipCode
        company
        avatarUrl
        phoneNumber
        isVerified
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      productReviewReviewUserId
      owner
      __typename
    }
  }
`;
export const onUpdateProductReview = /* GraphQL */ `
  subscription OnUpdateProductReview(
    $filter: ModelSubscriptionProductReviewFilterInput
    $owner: String
  ) {
    onUpdateProductReview(filter: $filter, owner: $owner) {
      id
      rating
      comment
      helpful
      isPurchased
      attachments
      postedAt
      productID
      ReviewUser {
        id
        name {
          given_name
          family_name
          __typename
        }
        city
        role
        email
        state
        status
        address
        country
        zipCode
        company
        avatarUrl
        phoneNumber
        isVerified
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      productReviewReviewUserId
      owner
      __typename
    }
  }
`;
export const onDeleteProductReview = /* GraphQL */ `
  subscription OnDeleteProductReview(
    $filter: ModelSubscriptionProductReviewFilterInput
    $owner: String
  ) {
    onDeleteProductReview(filter: $filter, owner: $owner) {
      id
      rating
      comment
      helpful
      isPurchased
      attachments
      postedAt
      productID
      ReviewUser {
        id
        name {
          given_name
          family_name
          __typename
        }
        city
        role
        email
        state
        status
        address
        country
        zipCode
        company
        avatarUrl
        phoneNumber
        isVerified
        createdAt
        updatedAt
        __typename
      }
      createdAt
      updatedAt
      productReviewReviewUserId
      owner
      __typename
    }
  }
`;
export const onCreateProduct = /* GraphQL */ `
  subscription OnCreateProduct(
    $filter: ModelSubscriptionProductFilterInput
    $owner: String
  ) {
    onCreateProduct(filter: $filter, owner: $owner) {
      id
      sku
      name
      code
      price
      taxes
      tags
      gender
      sizes
      publish
      coverUrl
      images
      colors
      quantity
      category
      available
      totalSold
      description
      totalRatings
      totalReviews
      inventoryType
      subDescription
      priceSale
      ratings {
        name
        starCount
        reviewCount
        __typename
      }
      saleLabel {
        enabled
        content
        __typename
      }
      newLabel {
        enabled
        content
        __typename
      }
      ProductReviews {
        items {
          id
          rating
          comment
          helpful
          isPurchased
          attachments
          postedAt
          productID
          createdAt
          updatedAt
          productReviewReviewUserId
          owner
          __typename
        }
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onUpdateProduct = /* GraphQL */ `
  subscription OnUpdateProduct(
    $filter: ModelSubscriptionProductFilterInput
    $owner: String
  ) {
    onUpdateProduct(filter: $filter, owner: $owner) {
      id
      sku
      name
      code
      price
      taxes
      tags
      gender
      sizes
      publish
      coverUrl
      images
      colors
      quantity
      category
      available
      totalSold
      description
      totalRatings
      totalReviews
      inventoryType
      subDescription
      priceSale
      ratings {
        name
        starCount
        reviewCount
        __typename
      }
      saleLabel {
        enabled
        content
        __typename
      }
      newLabel {
        enabled
        content
        __typename
      }
      ProductReviews {
        items {
          id
          rating
          comment
          helpful
          isPurchased
          attachments
          postedAt
          productID
          createdAt
          updatedAt
          productReviewReviewUserId
          owner
          __typename
        }
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
export const onDeleteProduct = /* GraphQL */ `
  subscription OnDeleteProduct(
    $filter: ModelSubscriptionProductFilterInput
    $owner: String
  ) {
    onDeleteProduct(filter: $filter, owner: $owner) {
      id
      sku
      name
      code
      price
      taxes
      tags
      gender
      sizes
      publish
      coverUrl
      images
      colors
      quantity
      category
      available
      totalSold
      description
      totalRatings
      totalReviews
      inventoryType
      subDescription
      priceSale
      ratings {
        name
        starCount
        reviewCount
        __typename
      }
      saleLabel {
        enabled
        content
        __typename
      }
      newLabel {
        enabled
        content
        __typename
      }
      ProductReviews {
        items {
          id
          rating
          comment
          helpful
          isPurchased
          attachments
          postedAt
          productID
          createdAt
          updatedAt
          productReviewReviewUserId
          owner
          __typename
        }
        nextToken
        __typename
      }
      createdAt
      updatedAt
      owner
      __typename
    }
  }
`;
