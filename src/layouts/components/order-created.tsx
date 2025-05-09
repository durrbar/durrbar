'use client'

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import useEcho from "src/hooks/use-echo";

import { useAuthContext } from "src/auth/hooks";
// import inside root layout
export default function OrderCreated() {
    const router = useRouter();

    const { user } = useAuthContext();
    const echo = useEcho();

    useEffect(() => {
        if (!echo || !user) return;

        const channel = echo.private(`OrderCreated.${user.id}`);

        const listener = (data: any) => {
            router.push(data.redirect_url);
            console.log('Real-time event received:', data);
        };

        channel.listen('OrderCreated', listener);

        // eslint-disable-next-line consistent-return
        return () => {
            channel.stopListening('OrderCreated', listener);
        };
    }, [echo, router, user]);

    return null;
}