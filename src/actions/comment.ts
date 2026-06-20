import type { ICommentItem, ICommentPagination } from 'src/types/comment';

import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';

import axios, { fetcher, endpoints } from 'src/utils/axios-old';

const options = {
    revalidateIfStale: true,
    revalidateOnFocus: false,
};

// ----------------------------------------------------------------------

export function useGetComments(type: string, id: string, queryString: string) {
    const shouldFetch = type && id;

    const URL = `${endpoints.comment(type, id)}?${queryString}`;

    const { data, isLoading, error, isValidating } = useSWR(
        shouldFetch ? URL : null,
        fetcher,
        {
            keepPreviousData: true,
            ...options,
        }
    );

    const memoizedValue = useMemo(
        () => ({
            comments: (data?.comments as ICommentPagination) || null,
            commentsLoading: isLoading,
            commentsError: error,
            commentsValidating: isValidating,
            commentsEmpty: !isLoading && !data?.comments?.data?.length,
        }),
        [data?.comments, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetComment(URL: string) {
    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, options);

    const memoizedValue = useMemo(
        () => ({
            comment: data?.comment as ICommentItem,
            commentLoading: isLoading,
            commentError: error,
            commentValidating: isValidating,
        }),
        [data?.comment, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export async function createComment(
    URL: string,
    mutateURL: string,
    commentData: Partial<ICommentItem>
) {
    /**
     * Work on server
     */
    // const response =
    await axios.post(URL, commentData);

    /**
     * Work in local
     */
    mutate(
        mutateURL,
        // (currentData: any) => {
        //     const comments: ICommentPagination[] = [...currentData?.data?.comments, response?.data?.comment];

        //     return {
        //         ...currentData,
        //         data: {
        //             ...currentData?.data,
        //             comments,
        //         },
        //     };
        // },
        false
    );
}

export async function updateComment(
    URL: string,
    mutateURL: string,
    commentData: Partial<ICommentItem>
) {
    /**
     * Work on server
     */
    // const response =
    await axios.put(URL, commentData);
    /**
     * Work in local
     */
    mutate(mutateURL);
    // mutate(
    //   URL,
    //   (currentData: any) => {
    //     const comments: IComment[] = currentData.comments.map((comment: IComment) => {

    //       // Update the comment if it matches the updatedcomment
    //       return comment.id === updatedcomment.id ? { ...updatedcomment } : comment;
    //     });

    //     return {
    //       ...currentData,
    //       comments,
    //     };
    //   },
    //   false
    // );
}

export async function deleteComment(URL: string, mutateURL: string) {
    /**
     * Work on server
     */
    await axios.delete(URL);

    /**
     * Work in local
     */
    mutate(
        mutateURL,
        // (currentData: any) => {
        //     const comments: ICommentItem[] = currentData.comments.filter(
        //         (comment: ICommentItem) => comment.id !== commentId
        //     );

        //     return {
        //         ...currentData,
        //         comments,
        //     };
        // },
        false
    );
}
