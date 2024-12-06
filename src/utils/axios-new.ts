'use server'

import axios from 'axios';
import { cookies } from 'next/headers';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

const axiosInstance = axios.create({
    baseURL: CONFIG.site.backendUrl,
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/json',
    },
    withCredentials: true,
    withXSRFToken: true
});

axiosInstance.interceptors.response.use(
    (res) => res,
    (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong!')
);

axiosInstance.interceptors.request.use(
    (config) => {
        const token = cookies().get(CONFIG.auth.token)?.value

        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config;
    }
    , (error) => Promise.reject(error)
)

export default axiosInstance;

// ----------------------------------------------------------------------