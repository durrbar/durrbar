import { Passkeys } from '@laravel/passkeys';

Passkeys.configure({
    fetch: {
        credentials: 'include',
    },
});

export * from '@laravel/passkeys';
export * from '@laravel/passkeys/react';
