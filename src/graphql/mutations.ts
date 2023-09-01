/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const createAddressBook = /* GraphQL */ `
  mutation CreateAddressBook(
    $input: CreateAddressBookInput!
    $condition: ModelAddressBookConditionInput
  ) {
    createAddressBook(input: $input, condition: $condition) {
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
export const updateAddressBook = /* GraphQL */ `
  mutation UpdateAddressBook(
    $input: UpdateAddressBookInput!
    $condition: ModelAddressBookConditionInput
  ) {
    updateAddressBook(input: $input, condition: $condition) {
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
export const deleteAddressBook = /* GraphQL */ `
  mutation DeleteAddressBook(
    $input: DeleteAddressBookInput!
    $condition: ModelAddressBookConditionInput
  ) {
    deleteAddressBook(input: $input, condition: $condition) {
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
export const createUser = /* GraphQL */ `
  mutation CreateUser(
    $input: CreateUserInput!
    $condition: ModelUserConditionInput
  ) {
    createUser(input: $input, condition: $condition) {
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
export const updateUser = /* GraphQL */ `
  mutation UpdateUser(
    $input: UpdateUserInput!
    $condition: ModelUserConditionInput
  ) {
    updateUser(input: $input, condition: $condition) {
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
export const deleteUser = /* GraphQL */ `
  mutation DeleteUser(
    $input: DeleteUserInput!
    $condition: ModelUserConditionInput
  ) {
    deleteUser(input: $input, condition: $condition) {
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
export const createProductReview = /* GraphQL */ `
  mutation CreateProductReview(
    $input: CreateProductReviewInput!
    $condition: ModelProductReviewConditionInput
  ) {
    createProductReview(input: $input, condition: $condition) {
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
export const updateProductReview = /* GraphQL */ `
  mutation UpdateProductReview(
    $input: UpdateProductReviewInput!
    $condition: ModelProductReviewConditionInput
  ) {
    updateProductReview(input: $input, condition: $condition) {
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
export const deleteProductReview = /* GraphQL */ `
  mutation DeleteProductReview(
    $input: DeleteProductReviewInput!
    $condition: ModelProductReviewConditionInput
  ) {
    deleteProductReview(input: $input, condition: $condition) {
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
export const createProduct = /* GraphQL */ `
  mutation CreateProduct(
    $input: CreateProductInput!
    $condition: ModelProductConditionInput
  ) {
    createProduct(input: $input, condition: $condition) {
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
export const updateProduct = /* GraphQL */ `
  mutation UpdateProduct(
    $input: UpdateProductInput!
    $condition: ModelProductConditionInput
  ) {
    updateProduct(input: $input, condition: $condition) {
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
export const deleteProduct = /* GraphQL */ `
  mutation DeleteProduct(
    $input: DeleteProductInput!
    $condition: ModelProductConditionInput
  ) {
    deleteProduct(input: $input, condition: $condition) {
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
