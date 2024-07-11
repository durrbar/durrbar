// ----------------------------------------------------------------------

import type { ITagItem } from "./tag";
import type { ICommentPagination } from "./comment";

export type IPostFilterValue = string;

export type IPostFilters = {
  'filter[publish]': string;
};

// ----------------------------------------------------------------------

export type IPostHero = {
  title: string;
  coverUrl: string;
  createdAt?: Date;
  author?: {
    name: string;
    photo_url: string;
  };
};


export type IPostAuthor = {
  name: string;
  photo_url: string;
  role: string;
  about: string;
  quotes: string;
  created_at: string;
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
  meta_title: string;
  total_views: number;
  total_shares: number;
  description: string;
  total_favorites: number;
  meta_keywords: string;
  meta_description: string;
  total_comments: number;
  comments: ICommentPagination;
  created_at: Date;
  favoritePerson: {
    name: string;
    photo_url: string;
  }[];
  author: IPostAuthor;
};

export type IPostItemsPagination = {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  first_page_url: string;
  last_page_url: string;
  next_page_url: null | string;
  prev_page_url: null | string;
  path: string;
  from: number;
  to: number;
  links: { url: null | string; label: string; active: boolean }[
  ];
  data: IPostItem[];
}
