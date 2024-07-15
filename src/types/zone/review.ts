import type { IUserItem } from "../user";
import type { IDateValue } from "../common";

// ----------------------------------------------------------------------

type IReviewUsers = {
  id: string;
  name: string;
  avatarUrl: string;
};

type IReviewReplyComment = {
  id: string;
  userId: string;
  message: string;
  createdAt: IDateValue;
  tagUser?: string;
};

export type IReviewItemProp = {
  id: string;
  name: string;
  rating: number;
  createdAt: IDateValue;
  message: string;
  helpful: number;
  avatarUrl: string;
  users: IReviewUsers[];
  replyComment: IReviewReplyComment[];
};

export type IProductReview = {
  id: string;
  userID: string;
  user: IUserItem;
  rating: number;
  comment: string;
  helpful: number;
  isPurchased: boolean;
  attachments?: string[];
  productID: string;
  createdAt: IDateValue;
};
