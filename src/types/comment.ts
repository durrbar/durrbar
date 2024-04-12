export type IUser = {
    id: string;
    name: string;
    photo_url: string;
};

export type ICommentItem = {
    id: string;
    content: string;
    created_at: Date;
    user: IUser;
    user_id: string;
    replies: (ICommentItem & { tag_user?: string })[];
};

export type ICommentPagination = {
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
    data: ICommentItem[];
}