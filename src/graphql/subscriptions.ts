/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateAddressBook = /* GraphQL */ `
  subscription OnCreateAddressBook(
    $filter: ModelSubscriptionAddressBookFilterInput
    $userID: String
  ) {
    onCreateAddressBook(filter: $filter, userID: $userID) {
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
export const onUpdateAddressBook = /* GraphQL */ `
  subscription OnUpdateAddressBook(
    $filter: ModelSubscriptionAddressBookFilterInput
    $userID: String
  ) {
    onUpdateAddressBook(filter: $filter, userID: $userID) {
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
export const onDeleteAddressBook = /* GraphQL */ `
  subscription OnDeleteAddressBook(
    $filter: ModelSubscriptionAddressBookFilterInput
    $userID: String
  ) {
    onDeleteAddressBook(filter: $filter, userID: $userID) {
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
export const onCreateUser = /* GraphQL */ `
  subscription OnCreateUser(
    $filter: ModelSubscriptionUserFilterInput
    $id: String
  ) {
    onCreateUser(filter: $filter, id: $id) {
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
export const onUpdateUser = /* GraphQL */ `
  subscription OnUpdateUser(
    $filter: ModelSubscriptionUserFilterInput
    $id: String
  ) {
    onUpdateUser(filter: $filter, id: $id) {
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
export const onDeleteUser = /* GraphQL */ `
  subscription OnDeleteUser(
    $filter: ModelSubscriptionUserFilterInput
    $id: String
  ) {
    onDeleteUser(filter: $filter, id: $id) {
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
export const onCreateReview = /* GraphQL */ `
  subscription OnCreateReview(
    $filter: ModelSubscriptionReviewFilterInput
    $userID: String
  ) {
    onCreateReview(filter: $filter, userID: $userID) {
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
export const onUpdateReview = /* GraphQL */ `
  subscription OnUpdateReview(
    $filter: ModelSubscriptionReviewFilterInput
    $userID: String
  ) {
    onUpdateReview(filter: $filter, userID: $userID) {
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
export const onDeleteReview = /* GraphQL */ `
  subscription OnDeleteReview(
    $filter: ModelSubscriptionReviewFilterInput
    $userID: String
  ) {
    onDeleteReview(filter: $filter, userID: $userID) {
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
export const onCreateReviewReplyComment = /* GraphQL */ `
  subscription OnCreateReviewReplyComment(
    $filter: ModelSubscriptionReviewReplyCommentFilterInput
    $reviewReplyCommentUserId: String
  ) {
    onCreateReviewReplyComment(
      filter: $filter
      reviewReplyCommentUserId: $reviewReplyCommentUserId
    ) {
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
export const onUpdateReviewReplyComment = /* GraphQL */ `
  subscription OnUpdateReviewReplyComment(
    $filter: ModelSubscriptionReviewReplyCommentFilterInput
    $reviewReplyCommentUserId: String
  ) {
    onUpdateReviewReplyComment(
      filter: $filter
      reviewReplyCommentUserId: $reviewReplyCommentUserId
    ) {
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
export const onDeleteReviewReplyComment = /* GraphQL */ `
  subscription OnDeleteReviewReplyComment(
    $filter: ModelSubscriptionReviewReplyCommentFilterInput
    $reviewReplyCommentUserId: String
  ) {
    onDeleteReviewReplyComment(
      filter: $filter
      reviewReplyCommentUserId: $reviewReplyCommentUserId
    ) {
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
export const onCreateCourse = /* GraphQL */ `
  subscription OnCreateCourse(
    $filter: ModelSubscriptionCourseFilterInput
    $userID: String
  ) {
    onCreateCourse(filter: $filter, userID: $userID) {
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
export const onUpdateCourse = /* GraphQL */ `
  subscription OnUpdateCourse(
    $filter: ModelSubscriptionCourseFilterInput
    $userID: String
  ) {
    onUpdateCourse(filter: $filter, userID: $userID) {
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
export const onDeleteCourse = /* GraphQL */ `
  subscription OnDeleteCourse(
    $filter: ModelSubscriptionCourseFilterInput
    $userID: String
  ) {
    onDeleteCourse(filter: $filter, userID: $userID) {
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
export const onCreateCourseLesson = /* GraphQL */ `
  subscription OnCreateCourseLesson(
    $filter: ModelSubscriptionCourseLessonFilterInput
    $userID: String
  ) {
    onCreateCourseLesson(filter: $filter, userID: $userID) {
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
export const onUpdateCourseLesson = /* GraphQL */ `
  subscription OnUpdateCourseLesson(
    $filter: ModelSubscriptionCourseLessonFilterInput
    $userID: String
  ) {
    onUpdateCourseLesson(filter: $filter, userID: $userID) {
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
export const onDeleteCourseLesson = /* GraphQL */ `
  subscription OnDeleteCourseLesson(
    $filter: ModelSubscriptionCourseLessonFilterInput
    $userID: String
  ) {
    onDeleteCourseLesson(filter: $filter, userID: $userID) {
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
export const onCreateCourseTeacher = /* GraphQL */ `
  subscription OnCreateCourseTeacher(
    $filter: ModelSubscriptionCourseTeacherFilterInput
    $userID: String
  ) {
    onCreateCourseTeacher(filter: $filter, userID: $userID) {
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
export const onUpdateCourseTeacher = /* GraphQL */ `
  subscription OnUpdateCourseTeacher(
    $filter: ModelSubscriptionCourseTeacherFilterInput
    $userID: String
  ) {
    onUpdateCourseTeacher(filter: $filter, userID: $userID) {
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
export const onDeleteCourseTeacher = /* GraphQL */ `
  subscription OnDeleteCourseTeacher(
    $filter: ModelSubscriptionCourseTeacherFilterInput
    $userID: String
  ) {
    onDeleteCourseTeacher(filter: $filter, userID: $userID) {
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
