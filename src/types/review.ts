import type { IUserItem } from "./user";
import type { IDateValue } from "./common";

// ----------------------------------------------------------------------

export type IReviewReplyComment = {
  id: string;
  userID: string;
  user: IUserItem;
  comment: string;
  createdAt: IDateValue;
  tagUser?: string;
};

export type IReviewItem = {
  id: string;
  userID: string;
  rating: number;
  comment: string;
  helpful: number;
  createdAt: IDateValue;
  user: IUserItem;
  parentID: string;
  isPurchased?: boolean;
  attachments?: string[];
  replyComments?: IReviewReplyComment[];
};

export type IReviewItemProp = {
  id: string;
  userID: string;
  name: string;
  rating: number;
  createdAt: IDateValue;
  comment: string;
  helpful: number;
  user: IUserItem;
  avatarUrl: string;
  firstName: string;
  lastName: string;
  isPurchased?: boolean;
  attachments?: string[];
  replyComments: IReviewReplyComment[];
};
