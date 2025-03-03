'use server';

import axios from 'axios';
import Cookies from 'js-cookie';
import { cookies, headers } from 'next/headers';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

const axiosInstance = axios.create({
    baseURL: CONFIG.site.backendUrl,
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/json',
    },
    withCredentials: true,
    withXSRFToken: true,
});

axiosInstance.interceptors.response.use(
    (res) => {
        // Check if response has set-cookie header and store it if necessary
        const setCookieHeader = res.headers['set-cookie'];
        // Handle both string and array cases
        if (Array.isArray(setCookieHeader)) {
            setCookieHeader.forEach((cookie) => {
                const [cookieNameValue] = cookie.split(';');
                const [cookieName, cookieValue] = cookieNameValue.split('=');
                Cookies.set(cookieName.trim(), cookieValue.trim(), { path: '/' });
            });
        }

        return res;
    },
    (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong!')
);

axiosInstance.interceptors.request.use(
    (config) => {
        const cookieStore = cookies();
        // const csrfToken = cookieStore.get("XSRF-TOKEN")?.value || "";

        // Forward all client headers (including security headers)
        const clientHeaders = headers();
        config.headers.set('User-Agent', clientHeaders.get('user-agent') || '');
        config.headers.set('Referer', clientHeaders.get('referer') || '');
        config.headers.set('Accept', clientHeaders.get('accept') || '');
        config.headers.set('Accept-Language', clientHeaders.get('accept-language') || '');
        config.headers.set('X-Forwarded-For', clientHeaders.get('x-forwarded-for') || '');
        config.headers.set('X-Requested-With', 'XMLHttpRequest');
        config.headers.set('Cookie', cookieStore.toString());
        //   "X-XSRF-TOKEN": csrfToken, // Send raw CSRF token (no decoding)

        return config;
    },
    (error) => Promise.reject(error)
);

export default axiosInstance;

// ----------------------------------------------------------------------
