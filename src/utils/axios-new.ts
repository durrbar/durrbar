'use server'

import axios from 'axios';
import { cookies } from 'next/headers';

import { CONFIG, BACKEND_URL } from 'src/config-global';

const authToken = CONFIG.auth.token

// ----------------------------------------------------------------------

const axiosInstance = axios.create({
    baseURL: BACKEND_URL,
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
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
        const token = cookies().get(authToken)?.value

        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config;
    }
    , (error) => Promise.reject(error)
)

export default axiosInstance;

// ----------------------------------------------------------------------