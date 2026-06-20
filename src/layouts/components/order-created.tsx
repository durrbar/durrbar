'use client';

import { useEffect } from 'react';

import { useRouter } from 'src/routes/hooks';

import { useEcho } from 'src/hooks/use-echo';

import { useAuthContext } from 'src/auth/hooks';
// import inside root layout
export default function OrderCreated() {
    const router = useRouter();

    const { user } = useAuthContext();

    const listener = (data: any) => {
        console.log('Real-time event received:', data);

        if (data?.redirect_url) {
            router.push(data.redirect_url);
        }
    };

    const echo = useEcho(`OrderCreated.${user?.id}`, 'OrderCreated', listener);

    useEffect(() => {
        if (!echo || !user) return;

        echo.listen();

        // eslint-disable-next-line consistent-return
        return () => {
            echo.leave();
        };
    }, [echo, user]);

    return null;
}
