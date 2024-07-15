import type { ITagItem } from "./tag";
import type { ICommentPagination } from "./comment";
import type { IDateValue, IPagination } from "./common";

export type IPostFilterValue = string;

export type IPostFilters = {
  'filter[publish]': string;
};

// ----------------------------------------------------------------------

export type IPostHero = {
  title: string;
  coverUrl: string;
  createdAt?: IDateValue;
  author?: {
    name: string;
    avatarUrl: string;
  };
};


export type IPostAuthor = {
  name: string;
  avatarUrl: string;
  role: string;
  about: string;
  quotes: string;
  createdAt: string;
}


export type IPostItem = {
  id: string;
  title: string;
  slug: string;
  tags: ITagItem[];
  publish: string;
  content: string;
  duration: string;
  cover: { path: string, url: string };
  metaTitle: string;
  totalViews: number;
  totalShares: number;
  description: string;
  totalFavorites: number;
  metaKeywords: string;
  metaDescription: string;
  totalComments: number;
  comments: ICommentPagination;
  createdAt: IDateValue;
  favoritePerson: {
    name: string;
    avatarUrl: string;
  }[];
  author: IPostAuthor;
};

export type IPostItemsPagination = {
  data: IPostItem[];
  meta: IPagination;
}
