import { Passkeys } from '@laravel/passkeys';

const getCookie = (name: string): string | null => {
    if (typeof document === 'undefined') {
        return null;
    }

    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));

    return match ? decodeURIComponent(match[1]) : null;
};

const xsrfToken = getCookie('XSRF-TOKEN');

Passkeys.configure({
    fetch: {
        credentials: 'include',
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            Accept: 'application/json',
            ...(xsrfToken ? { 'X-XSRF-TOKEN': xsrfToken } : {}),
        },
    },
});

export * from '@laravel/passkeys';
export * from '@laravel/passkeys/react';
