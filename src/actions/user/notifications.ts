import type { NotificationItemProps } from 'src/layouts/components/notifications-drawer/notification-item';

import useSWR from 'swr';
import { useMemo } from 'react';

import { fetcher, endpoints } from 'src/utils/axios-old';


export function useGetNotifications() {
    const URL = endpoints.user.notifications;
    const { data, isLoading, error, isValidating } = useSWR(URL, fetcher);

    const memoizedValue = useMemo(
        () => ({
            notifications: (data?.notifications as NotificationItemProps[]) || [],
            notificationsLoading: isLoading,
            notificationsError: error,
            notificationsValidating: isValidating,
            notificationsEmpty: !isLoading && !data?.notifications?.length,
        }),
        [data?.notifications, isLoading, error, isValidating]
    );

    return memoizedValue;
}
