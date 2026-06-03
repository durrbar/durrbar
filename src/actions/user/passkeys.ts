

import type { IPasskey } from 'src/types/user';

import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';

import axios, { fetcher, endpoints } from 'src/utils/axios-old';


export function useGetPasskeys() {
    const URL = endpoints.user.passkeys;
    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            passkeys: (data?.passkeys as IPasskey[]) || [],
            passkeysLoading: isLoading,
            passkeysError: error,
            passkeysValidating: isValidating,
            passkeysEmpty: !isLoading && !data?.passkeys?.length,
            mutate
        }),
        [data?.passkeys, isLoading, error, isValidating]
    );

    return memoizedValue;
}

export async function deletePasskey(passkeyId: string) {
    const URL = endpoints.user.passkeys;

    /**
     * Work on server
     */
    await axios.delete(URL.concat('/', passkeyId));

    /**
     * Work in local
     */
    mutate(
        URL,
        (currentData: any) => {
            const passkeys: IPasskey[] = currentData.passkeys.filter(
                (passkey: IPasskey) => passkey.id !== passkeyId
            );

            return {
                ...currentData,
                passkeys,
            };
        },
        false
    );
}