import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

import { paths } from 'src/routes/paths';

const PASSWORD_CONFIRMATION_MESSAGE = 'Password confirmation required.';

export function isPasswordConfirmation(error: unknown) {
    const message =
        typeof error === 'string'
            ? error
            : error instanceof Error
                ? error.message
                : typeof error === 'object' &&
                    error !== null &&
                    'message' in error &&
                    typeof error.message === 'string'
                    ? error.message
                    : null;

    if (message === PASSWORD_CONFIRMATION_MESSAGE) {
        return true;
    }

    return false;
}

export function toPasswordConfirmation(router: AppRouterInstance) {
    const searchParams = new URLSearchParams({ returnTo: window.location.pathname }).toString();

    const href = `${paths.auth.confirmPassword}?${searchParams}`;

    router.push(href);
}

export function handlePasswordConfirmation(error: unknown, router: AppRouterInstance) {
    if (isPasswordConfirmation(error)) { toPasswordConfirmation(router) };
}
