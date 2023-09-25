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
export const createUser = /* GraphQL */ `
  mutation CreateUser(
    $input: CreateUserInput!
    $condition: ModelUserConditionInput
  ) {
    createUser(input: $input, condition: $condition) {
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
export const updateUser = /* GraphQL */ `
  mutation UpdateUser(
    $input: UpdateUserInput!
    $condition: ModelUserConditionInput
  ) {
    updateUser(input: $input, condition: $condition) {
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
export const deleteUser = /* GraphQL */ `
  mutation DeleteUser(
    $input: DeleteUserInput!
    $condition: ModelUserConditionInput
  ) {
    deleteUser(input: $input, condition: $condition) {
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
export const createReview = /* GraphQL */ `
  mutation CreateReview(
    $input: CreateReviewInput!
    $condition: ModelReviewConditionInput
  ) {
    createReview(input: $input, condition: $condition) {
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
export const updateReview = /* GraphQL */ `
  mutation UpdateReview(
    $input: UpdateReviewInput!
    $condition: ModelReviewConditionInput
  ) {
    updateReview(input: $input, condition: $condition) {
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
export const deleteReview = /* GraphQL */ `
  mutation DeleteReview(
    $input: DeleteReviewInput!
    $condition: ModelReviewConditionInput
  ) {
    deleteReview(input: $input, condition: $condition) {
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
export const createReviewReplyComment = /* GraphQL */ `
  mutation CreateReviewReplyComment(
    $input: CreateReviewReplyCommentInput!
    $condition: ModelReviewReplyCommentConditionInput
  ) {
    createReviewReplyComment(input: $input, condition: $condition) {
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
export const updateReviewReplyComment = /* GraphQL */ `
  mutation UpdateReviewReplyComment(
    $input: UpdateReviewReplyCommentInput!
    $condition: ModelReviewReplyCommentConditionInput
  ) {
    updateReviewReplyComment(input: $input, condition: $condition) {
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
export const deleteReviewReplyComment = /* GraphQL */ `
  mutation DeleteReviewReplyComment(
    $input: DeleteReviewReplyCommentInput!
    $condition: ModelReviewReplyCommentConditionInput
  ) {
    deleteReviewReplyComment(input: $input, condition: $condition) {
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
export const createCourse = /* GraphQL */ `
  mutation CreateCourse(
    $input: CreateCourseInput!
    $condition: ModelCourseConditionInput
  ) {
    createCourse(input: $input, condition: $condition) {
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
export const updateCourse = /* GraphQL */ `
  mutation UpdateCourse(
    $input: UpdateCourseInput!
    $condition: ModelCourseConditionInput
  ) {
    updateCourse(input: $input, condition: $condition) {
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
export const deleteCourse = /* GraphQL */ `
  mutation DeleteCourse(
    $input: DeleteCourseInput!
    $condition: ModelCourseConditionInput
  ) {
    deleteCourse(input: $input, condition: $condition) {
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
export const createCourseLesson = /* GraphQL */ `
  mutation CreateCourseLesson(
    $input: CreateCourseLessonInput!
    $condition: ModelCourseLessonConditionInput
  ) {
    createCourseLesson(input: $input, condition: $condition) {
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
export const updateCourseLesson = /* GraphQL */ `
  mutation UpdateCourseLesson(
    $input: UpdateCourseLessonInput!
    $condition: ModelCourseLessonConditionInput
  ) {
    updateCourseLesson(input: $input, condition: $condition) {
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
export const deleteCourseLesson = /* GraphQL */ `
  mutation DeleteCourseLesson(
    $input: DeleteCourseLessonInput!
    $condition: ModelCourseLessonConditionInput
  ) {
    deleteCourseLesson(input: $input, condition: $condition) {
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
export const createCourseTeacher = /* GraphQL */ `
  mutation CreateCourseTeacher(
    $input: CreateCourseTeacherInput!
    $condition: ModelCourseTeacherConditionInput
  ) {
    createCourseTeacher(input: $input, condition: $condition) {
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
export const updateCourseTeacher = /* GraphQL */ `
  mutation UpdateCourseTeacher(
    $input: UpdateCourseTeacherInput!
    $condition: ModelCourseTeacherConditionInput
  ) {
    updateCourseTeacher(input: $input, condition: $condition) {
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
export const deleteCourseTeacher = /* GraphQL */ `
  mutation DeleteCourseTeacher(
    $input: DeleteCourseTeacherInput!
    $condition: ModelCourseTeacherConditionInput
  ) {
    deleteCourseTeacher(input: $input, condition: $condition) {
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
