//
import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';
// utils
import axios, { fetcher, endpoints } from 'src/utils/axios';
// types
import { IAddressItem } from 'src/types/address';

// ----------------------------------------------------------------------

export function useGetAddresses() {
    const URL = endpoints.user.address;

    const { data, isLoading, error, isValidating, mutate } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            addresses: (data?.addresses as IAddressItem[]) || [],
            addressesLoading: isLoading,
            addressesError: error,
            addressesValidating: isValidating,
            addressesEmpty: !isLoading && !data?.addresses.length,
            mutate,
        }),
        [data?.addresses, error, isLoading, isValidating, mutate]
    );

    return memoizedValue;
}

export function useGetAddress(id: string) {
    const URL = endpoints.user.address.concat('/', id);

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

export async function createAddress(addressData: IAddressItem) {
    const URL = endpoints.user.address;

    /**
     * Work on server
     */
    const response = await axios.post(URL, addressData);

    /**
     * Work in local
     */
    mutate(
        URL,
        (currentData: any) => {
            const addresses: IAddressItem[] = [...currentData?.addresses, response?.data?.address];

            return {
                ...currentData,
                addresses,
            };
        },
        false
    );
}

export async function updateAddress(addressData: Partial<IAddressItem>) {
    const URL = endpoints.user.address;

    /**
     * Work on server
     */
    const response = await axios.put(URL.concat('/', addressData?.id as string), addressData);
    const updatedAddress = response?.data?.address;
    /**
     * Work in local
     */
    mutate(
        URL,
        (currentData: any) => {
            const addresses: IAddressItem[] = currentData.addresses.map((address: IAddressItem) => {
                // Check if updated address has primary true then set it to false
                if (updatedAddress.primary === true) {
                    address.primary = false;
                }

                // Update the address if it matches the updatedAddress
                return address.id === updatedAddress.id ? { ...updatedAddress } : address;
            });

            return {
                ...currentData,
                addresses,
            };
        },
        false
    );
}

export async function deleteAddress(addressId: string) {
    const URL = endpoints.user.address;

    /**
     * Work on server
     */
    await axios.delete(URL.concat('/', addressId));

    /**
     * Work in local
     */
    mutate(
        URL,
        (currentData: any) => {
            const addresses: IAddressItem[] = currentData.addresses.filter(
                (address: IAddressItem) => address.id !== addressId
            );

            return {
                ...currentData,
                addresses,
            };
        },
        false
    );
}
