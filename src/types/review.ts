// ----------------------------------------------------------------------

import type { IUserItem } from "./user";

export type IReviewReplyComment = {
  id: string;
  userID: string;
  user: IUserItem;
  comment: string;
  createdAt: Date;
  tagUser?: string;
};

export type IReviewReplyComments = {
  items: IReviewReplyComment[];
  nextToken: null | string;
};

export type IReviewItem = {
  id: string;
  userID: string;
  rating: number;
  comment: string;
  helpful: number;
  createdAt: Date;
  user: IUserItem;
  parentID: string;
  isPurchased?: boolean;
  attachments?: string[];
  replyComments?: {
    items: IReviewReplyComment[];
    nextToken: null | string;
  };
};

export type IReviewItems = {
  items: IReviewItem[],
  nextToken: null | string;
};

export type IReviewItemProp = {
  id: string;
  userID: string;
  name: string;
  rating: number;
  createdAt: Date;
  comment: string;
  helpful: number;
  user: IUserItem;
  avatarUrl: string;
  given_name: string;
  family_name: string;
  isPurchased?: boolean;
  attachments?: string[];
  replyComment: IReviewReplyComments[];
};

export type IReviewItemsProp = {
  items: IReviewItemProp[],
  nextToken: null | string;
};
