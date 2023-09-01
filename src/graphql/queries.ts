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
export const getUser = /* GraphQL */ `
  query GetUser($id: ID!) {
    getUser(id: $id) {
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
export const listUsers = /* GraphQL */ `
  query ListUsers(
    $filter: ModelUserFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listUsers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getProductReview = /* GraphQL */ `
  query GetProductReview($id: ID!) {
    getProductReview(id: $id) {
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
export const listProductReviews = /* GraphQL */ `
  query ListProductReviews(
    $filter: ModelProductReviewFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listProductReviews(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const productReviewsByProductID = /* GraphQL */ `
  query ProductReviewsByProductID(
    $productID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelProductReviewFilterInput
    $limit: Int
    $nextToken: String
  ) {
    productReviewsByProductID(
      productID: $productID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getProduct = /* GraphQL */ `
  query GetProduct($id: ID!) {
    getProduct(id: $id) {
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
export const listProducts = /* GraphQL */ `
  query ListProducts(
    $filter: ModelProductFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listProducts(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
          nextToken
          __typename
        }
        createdAt
        updatedAt
        owner
        __typename
      }
      nextToken
      __typename
    }
  }
`;
