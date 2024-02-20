import useSWR from 'swr';
import { useMemo } from 'react';
// utils
import { fetcher, endpoints } from 'src/utils/axios';
// types
import { IAddressItem } from 'src/types/address';

// ----------------------------------------------------------------------

export function useGetAddresses() {
    const URL = endpoints.user.address;

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            addresses: (data?.addresses as IAddressItem[]) || [],
            addressesLoading: isLoading,
            addressesError: error,
            addressesValidating: isValidating,
            addressesEmpty: !isLoading && !data?.addresses.length,
        }),
        [data?.addresses, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetAddress(id: string) {
    const URL = `${endpoints.user.address}/${id}`;

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            address: data?.address as IAddressItem,
            addressLoading: isLoading,
            addressError: error,
            addressValidating: isValidating,
        }),
        [data?.address, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetLatestAddresses(title: string) {
    const URL = title ? [endpoints.post.latest, { params: { title } }] : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            latestaddresses: (data?.latestaddresses as IAddressItem[]) || [],
            latestaddressesLoading: isLoading,
            latestaddressesError: error,
            latestaddressesValidating: isValidating,
            latestaddressesEmpty: !isLoading && !data?.latestaddresses.length,
        }),
        [data?.latestaddresses, error, isLoading, isValidating]
    );

    return memoizedValue;
}

// ----------------------------------------------------------------------

export function useSearchaddresses(query: string) {
    const URL = query ? [endpoints.post.search, { params: { query } }] : '';

    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, {
        keepPreviousData: true,
    });

    const memoizedValue = useMemo(
        () => ({
            searchResults: (data?.results as IAddressItem[]) || [],
            searchLoading: isLoading,
            searchError: error,
            searchValidating: isValidating,
            searchEmpty: !isLoading && !data?.results.length,
        }),
        [data?.results, error, isLoading, isValidating]
    );

    return memoizedValue;
}
