import type { IDateValue, IPagination } from "./common";

// ----------------------------------------------------------------------

export type IUser = {
    id: string;
    name: string;
    avatarUrl: string;
};

export type ICommentItem = {
    id: string;
    parentId?: string;
    content: string;
    createdAt: IDateValue;
    author: IUser;
    authorId: string;
    comments?: (ICommentItem & { tagUser?: string })[];
};

export type ICommentPagination = {
    data: ICommentItem[];
    meta: IPagination
}
