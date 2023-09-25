/* tslint:disable */
/* eslint-disable */

export const getProductC = /* GraphQL */ `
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
      }
      saleLabel {
        enabled
        content
      }
      newLabel {
        enabled
        content
      }
      reviews {
        items {
          attachments
          comment
          courseID
          createdAt
          helpful
          id
          isPurchased
          productID
          rating
          replyComments {
            items {
              comment
              createdAt
              id
              reviewID
              reviewReplyCommentUserId
              tagUser
              updatedAt
              userID
              user {
                family_name
                given_name
                id
                avatarUrl
              }
            }
          }
          reviewUserId
          user {
            family_name
            given_name
            id
            avatarUrl
          }
          userID
        }
      }
      createdAt
      updatedAt
      owner
    }
  }
`;
export const getProduct = /* GraphQL */ `
query GetProduct($id: ID!) {
  getProduct(id: $id) {
    id
    name
    available
    category
    code
    colors
    coverUrl
    createdAt
    description
    gender
    images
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
        reviews {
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