
// types
import type { ITagItem } from 'src/types/tag';

import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';

// utils
import axios, { fetcher, endpoints } from 'src/utils/axios-old';

const options = {
    revalidateIfStale: false,
    revalidateOnFocus: false
}

// ----------------------------------------------------------------------

export function useGetTags(URL: string) {
    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, options);

    const memoizedValue = useMemo(
        () => ({
            tags: (data?.tags as ITagItem[]) || [],
            tagsLoading: isLoading,
            tagsError: error,
            tagsValidating: isValidating,
            tagsEmpty: !isLoading && !data?.tags?.data?.length,
        }),
        [data?.tags, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetTag(URL: string) {

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, options);

    const memoizedValue = useMemo(
        () => ({
            tag: data?.tag as ITagItem,
            tagLoading: isLoading,
            tagError: error,
            tagValidating: isValidating,
        }),
        [data?.tag, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useSearchTags(query: string) {
    const URL = query ? [endpoints.tag.search, { params: { query } }] : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, {
        keepPreviousData: true,
    });

    const memoizedValue = useMemo(
        () => ({
            searchResults: (data?.results as ITagItem[]) || [],
            searchLoading: isLoading,
            searchError: error,
            searchValidating: isValidating,
            searchEmpty: !isLoading && !data?.results.length,
        }),
        [data?.results, error, isLoading, isValidating]
    );

    return memoizedValue;
}

export async function createTag(tagData: ITagItem) {
    const URL = endpoints.tag.dashboard;

    /**
     * Work on server
     */
    const response = await axios.post(URL, tagData);

    /**
     * Work in local
     */
    mutate(
        URL,
        (currentData: any) => {
            const tags: ITagItem[] = [...currentData.tags, response?.data?.tag];

            return {
                ...currentData,
                tags,
            };
        },
        false
    );
}

export async function updatetag(tagData: Partial<ITagItem>, id: string) {
    const URL = endpoints.tag.dashboard;

    /**
     * Work on server
     */
    const response = await axios.put(URL.concat('/', id), tagData);
    const updatedtag = response?.data?.tag;

    console.log('updatedtag', updatedtag)
    /**
     * Work in local
     */
    mutate(URL.concat('/', id));
    // mutate(
    //   URL,
    //   (currentData: any) => {
    //     const tags: ItagItem[] = currentData.tags.map((tag: ItagItem) => {

    //       // Update the tag if it matches the updatedtag
    //       return tag.id === updatedtag.id ? { ...updatedtag } : tag;
    //     });

    //     return {
    //       ...currentData,
    //       tags,
    //     };
    //   },
    //   false
    // );
}

export async function deletetag(tagId: string) {
    const URL = endpoints.tag.dashboard;

    /**
     * Work on server
     */
    await axios.delete(URL.concat('/', tagId));

    /**
     * Work in local
     */
    mutate(
        URL,
        (currentData: any) => {
            const tags: ITagItem[] = currentData.tags.filter(
                (tag: ITagItem) => tag.id !== tagId
            );

            return {
                ...currentData,
                tags,
            };
        },
        false
    );
}