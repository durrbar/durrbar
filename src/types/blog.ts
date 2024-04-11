// ----------------------------------------------------------------------

export type IPostFilterValue = string;

export type IPostFilters = {
  publish: string;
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

export type IPostComment = {
  id: string;
  content: string;
  created_at: Date;
  user: {
    id: string;
    name: string;
    photo_url: string;
  };
  children: {
    id: string;
    userId: string;
    user: {
      id: string;
      name: string;
      photo_url: string;
    };
    content: string;
    created_at: Date;
    tag_user?: string;
  }[];
};

export type IPostAuthor = {
  name: string;
  photo_url: string;
  role: string;
  about: string;
  quotes: string;
  created_at: string;
}

export type IPostCommentPagination = {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  first_page_url: string;
  last_page_url: string;
  next_page_url: string | null;
  prev_page_url: string | null;
  path: string;
  from: number;
  to: number;
  links: { url: null | string; label: string; active: boolean }[
  ];
  data: IPostComment[];
}

export type IPostItem = {
  id: string;
  title: string;
  tags: string[];
  publish: string;
  content: string;
  duration: string;
  cover_url: string;
  meta_title: string;
  total_views: number;
  total_shares: number;
  description: string;
  total_favorites: number;
  meta_keywords: string[];
  meta_description: string;
  total_comments: number;
  comments: IPostCommentPagination;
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
