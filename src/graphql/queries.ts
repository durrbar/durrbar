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
      primary
      addressType
      userID
      User {
        id
        given_name
        family_name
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
        ReviewReplyComment {
          id
          reviewReplyCommentUserId
          comment
          tagUser
          reviewID
          createdAt
          updatedAt
          __typename
        }
        Review {
          id
          userID
          rating
          comment
          helpful
          isPurchased
          attachments
          productID
          courseID
          createdAt
          updatedAt
          reviewUserId
          __typename
        }
        AddressBooks {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        userReviewReplyCommentId
        userReviewId
        __typename
      }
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
        primary
        addressType
        userID
        User {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const addressBooksByUserID = /* GraphQL */ `
  query AddressBooksByUserID(
    $userID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelAddressBookFilterInput
    $limit: Int
    $nextToken: String
  ) {
    addressBooksByUserID(
      userID: $userID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        name
        address
        city
        state
        country
        zipCode
        phoneNumber
        primary
        addressType
        userID
        User {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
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
      given_name
      family_name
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
      ReviewReplyComment {
        id
        reviewReplyCommentUserId
        comment
        tagUser
        reviewID
        user {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        createdAt
        updatedAt
        __typename
      }
      Review {
        id
        userID
        user {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        rating
        comment
        helpful
        isPurchased
        attachments
        productID
        courseID
        replyComments {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        reviewUserId
        __typename
      }
      AddressBooks {
        items {
          id
          name
          address
          city
          state
          country
          zipCode
          phoneNumber
          primary
          addressType
          userID
          createdAt
          updatedAt
          __typename
        }
        nextToken
        __typename
      }
      createdAt
      updatedAt
      userReviewReplyCommentId
      userReviewId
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
        given_name
        family_name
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
        ReviewReplyComment {
          id
          reviewReplyCommentUserId
          comment
          tagUser
          reviewID
          createdAt
          updatedAt
          __typename
        }
        Review {
          id
          userID
          rating
          comment
          helpful
          isPurchased
          attachments
          productID
          courseID
          createdAt
          updatedAt
          reviewUserId
          __typename
        }
        AddressBooks {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        userReviewReplyCommentId
        userReviewId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getReview = /* GraphQL */ `
  query GetReview($id: ID!) {
    getReview(id: $id) {
      id
      userID
      user {
        id
        given_name
        family_name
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
        ReviewReplyComment {
          id
          reviewReplyCommentUserId
          comment
          tagUser
          reviewID
          createdAt
          updatedAt
          __typename
        }
        Review {
          id
          userID
          rating
          comment
          helpful
          isPurchased
          attachments
          productID
          courseID
          createdAt
          updatedAt
          reviewUserId
          __typename
        }
        AddressBooks {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        userReviewReplyCommentId
        userReviewId
        __typename
      }
      rating
      comment
      helpful
      isPurchased
      attachments
      productID
      courseID
      replyComments {
        items {
          id
          reviewReplyCommentUserId
          comment
          tagUser
          reviewID
          createdAt
          updatedAt
          __typename
        }
        nextToken
        __typename
      }
      createdAt
      updatedAt
      reviewUserId
      __typename
    }
  }
`;
export const listReviews = /* GraphQL */ `
  query ListReviews(
    $filter: ModelReviewFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listReviews(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        userID
        user {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        rating
        comment
        helpful
        isPurchased
        attachments
        productID
        courseID
        replyComments {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        reviewUserId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const reviewsByProductID = /* GraphQL */ `
  query ReviewsByProductID(
    $productID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelReviewFilterInput
    $limit: Int
    $nextToken: String
  ) {
    reviewsByProductID(
      productID: $productID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        userID
        user {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        rating
        comment
        helpful
        isPurchased
        attachments
        productID
        courseID
        replyComments {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        reviewUserId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const reviewsByCourseID = /* GraphQL */ `
  query ReviewsByCourseID(
    $courseID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelReviewFilterInput
    $limit: Int
    $nextToken: String
  ) {
    reviewsByCourseID(
      courseID: $courseID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        userID
        user {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        rating
        comment
        helpful
        isPurchased
        attachments
        productID
        courseID
        replyComments {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        reviewUserId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getReviewReplyComment = /* GraphQL */ `
  query GetReviewReplyComment($id: ID!) {
    getReviewReplyComment(id: $id) {
      id
      reviewReplyCommentUserId
      comment
      tagUser
      reviewID
      user {
        id
        given_name
        family_name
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
        ReviewReplyComment {
          id
          reviewReplyCommentUserId
          comment
          tagUser
          reviewID
          createdAt
          updatedAt
          __typename
        }
        Review {
          id
          userID
          rating
          comment
          helpful
          isPurchased
          attachments
          productID
          courseID
          createdAt
          updatedAt
          reviewUserId
          __typename
        }
        AddressBooks {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        userReviewReplyCommentId
        userReviewId
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const listReviewReplyComments = /* GraphQL */ `
  query ListReviewReplyComments(
    $filter: ModelReviewReplyCommentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listReviewReplyComments(
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        reviewReplyCommentUserId
        comment
        tagUser
        reviewID
        user {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const reviewReplyCommentsByReviewID = /* GraphQL */ `
  query ReviewReplyCommentsByReviewID(
    $reviewID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelReviewReplyCommentFilterInput
    $limit: Int
    $nextToken: String
  ) {
    reviewReplyCommentsByReviewID(
      reviewID: $reviewID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        reviewReplyCommentUserId
        comment
        tagUser
        reviewID
        user {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getCourse = /* GraphQL */ `
  query GetCourse($id: ID!) {
    getCourse(id: $id) {
      id
      userID
      slug
      price
      level
      coverUrl
      category
      skills
      priceSale
      resources
      totalHours
      description
      bestSeller
      languages
      learnList
      ratingNumber
      totalQuizzes
      totalReviews
      totalStudents
      shareLinks {
        facebook
        instagram
        linkedin
        x
        __typename
      }
      lessons {
        items {
          id
          userID
          title
          duration
          videoPath
          unLocked
          description
          courseID
          createdAt
          updatedAt
          __typename
        }
        nextToken
        __typename
      }
      teachers {
        items {
          id
          userID
          role
          ratingNumber
          totalCourses
          totalReviews
          totalStudents
          courseID
          createdAt
          updatedAt
          courseTeacherUserId
          __typename
        }
        nextToken
        __typename
      }
      reviews {
        items {
          id
          userID
          rating
          comment
          helpful
          isPurchased
          attachments
          productID
          courseID
          createdAt
          updatedAt
          reviewUserId
          __typename
        }
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const listCourses = /* GraphQL */ `
  query ListCourses(
    $filter: ModelCourseFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listCourses(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        userID
        slug
        price
        level
        coverUrl
        category
        skills
        priceSale
        resources
        totalHours
        description
        bestSeller
        languages
        learnList
        ratingNumber
        totalQuizzes
        totalReviews
        totalStudents
        shareLinks {
          facebook
          instagram
          linkedin
          x
          __typename
        }
        lessons {
          nextToken
          __typename
        }
        teachers {
          nextToken
          __typename
        }
        reviews {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getCourseLesson = /* GraphQL */ `
  query GetCourseLesson($id: ID!) {
    getCourseLesson(id: $id) {
      id
      userID
      title
      duration
      videoPath
      unLocked
      description
      courseID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const listCourseLessons = /* GraphQL */ `
  query ListCourseLessons(
    $filter: ModelCourseLessonFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listCourseLessons(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        userID
        title
        duration
        videoPath
        unLocked
        description
        courseID
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const courseLessonsByCourseID = /* GraphQL */ `
  query CourseLessonsByCourseID(
    $courseID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelCourseLessonFilterInput
    $limit: Int
    $nextToken: String
  ) {
    courseLessonsByCourseID(
      courseID: $courseID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        userID
        title
        duration
        videoPath
        unLocked
        description
        courseID
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getCourseTeacher = /* GraphQL */ `
  query GetCourseTeacher($id: ID!) {
    getCourseTeacher(id: $id) {
      id
      userID
      role
      user {
        id
        given_name
        family_name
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
        ReviewReplyComment {
          id
          reviewReplyCommentUserId
          comment
          tagUser
          reviewID
          createdAt
          updatedAt
          __typename
        }
        Review {
          id
          userID
          rating
          comment
          helpful
          isPurchased
          attachments
          productID
          courseID
          createdAt
          updatedAt
          reviewUserId
          __typename
        }
        AddressBooks {
          nextToken
          __typename
        }
        createdAt
        updatedAt
        userReviewReplyCommentId
        userReviewId
        __typename
      }
      ratingNumber
      totalCourses
      totalReviews
      totalStudents
      courseID
      createdAt
      updatedAt
      courseTeacherUserId
      __typename
    }
  }
`;
export const listCourseTeachers = /* GraphQL */ `
  query ListCourseTeachers(
    $filter: ModelCourseTeacherFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listCourseTeachers(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        userID
        role
        user {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        ratingNumber
        totalCourses
        totalReviews
        totalStudents
        courseID
        createdAt
        updatedAt
        courseTeacherUserId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const courseTeachersByCourseID = /* GraphQL */ `
  query CourseTeachersByCourseID(
    $courseID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelCourseTeacherFilterInput
    $limit: Int
    $nextToken: String
  ) {
    courseTeachersByCourseID(
      courseID: $courseID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        userID
        role
        user {
          id
          given_name
          family_name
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
          userReviewReplyCommentId
          userReviewId
          __typename
        }
        ratingNumber
        totalCourses
        totalReviews
        totalStudents
        courseID
        createdAt
        updatedAt
        courseTeacherUserId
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
      reviews {
        items {
          id
          userID
          rating
          comment
          helpful
          isPurchased
          attachments
          productID
          courseID
          createdAt
          updatedAt
          reviewUserId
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
