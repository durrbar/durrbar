import type { AxiosRequestConfig } from 'axios';

import axios from 'axios';

import { CONFIG } from 'src/config-global';

import { paramCase } from './change-case';

// ----------------------------------------------------------------------

const axiosInstanceB = axios.create({ baseURL: CONFIG.site.hostApi });

axiosInstanceB.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject(new Error(error.response && { data: error.response.data, status: error.response.status } || 'Something went wrong'))
);

export { axiosInstanceB };

// ----------------------------------------------------------------------

export const fetcherB = async (args: string | [string, AxiosRequestConfig]) => {
  const [url, config] = Array.isArray(args) ? args : [args];

  const res = await axiosInstanceB.get(url, { ...config });

  return res.data;
};

// ----------------------------------------------------------------------

const axiosInstance = axios.create({
  baseURL: CONFIG.site.backendUrl,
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

// axiosInstance.interceptors.request.use(function (config) {
//   // Do something before request is sent
//   console.log(config);
//   return config;
// }, function (error) {
//   // Do something with request error
//   return Promise.reject(error);
// })

export default axiosInstance;

// ----------------------------------------------------------------------

export const fetcher = async (args: string | [string, AxiosRequestConfig]) => {
  const [url, config] = Array.isArray(args) ? args : [args];

  const res = await axiosInstance.get(url, { ...config });

  return res.data;
};

// ----------------------------------------------------------------------

export const endpoints = {
  chat: '/api/chat',
  kanban: '/api/kanban',
  calendar: '/api/calendar',
  auth: {
    login: '/api/v1/auth/login',
    loginCallback: '/api/v1/auth/login/callback',
    loginProvider: (provider: string) => `/api/v1/auth/login/redirect/${provider}`,
    register: '/api/v1/auth/register',
    logout: '/api/v1/auth/logout',

    forgotPassword: '/api/v1/auth/forgot-password',
    newPassword: '/api/v1/auth/reset-password',

    resendCodeEmailVerification: '/api/v1/auth/email/verification-notification',

    twoFactorChallenge: '/api/v1/auth/two-factor-challenge',
  },
  user: {
    me: '/api/v1/user/me',
    address: '/api/v1/user/address',

    changePassword: '/api/v1/user/password',
    confirmPasswordStatus: '/api/v1/user/confirm-password-status',

    updatePhoto: '/api/v1/user/profile-photo',
    removePhoto: '/api/v1/user/remove-photo',
    updateProfileInfo: '/api/v1/user/profile-information',
    updatePassword: '/api/v1/user/update-password',
    confirmPassword: '/api/v1/user/confirm-password',

    twoFactorQrCode: '/api/v1/user/two-factor-qr-code',
    twoFactorAuthentication: '/api/v1/user/two-factor-authentication',
    twoFactorRecoveryCodes: '/api/v1/user/two-factor-recovery-codes',
    confirmedTwoFactorAuthentication: '/api/v1/user/confirmed-two-factor-authentication',
  },
  mail: {
    list: '/api/mail/list',
    details: '/api/mail/details',
    labels: '/api/mail/labels',
  },
  post: {
    root: '/api/v1/posts',
    latest: '/api/v1/post/latest',
    search: '/api/v1/post/search',
    featureds: '/api/v1/post/featureds',
    details: (slug: string) => `/api/v1/posts/${paramCase(slug)}`,
    dashboard: {
      root: `/api/v1/dashboard/posts`,
      details: (id: string) => `/api/v1/dashboard/posts/${paramCase(id)}`,
    },
  },
  product: {
    create: '/api/product',
    list: '/api/product/list',
    details: '/api/product/details',
    search: '/api/product/search',
  },
  tag: {
    list: '/api/v1/tag/list',
    dashboard: '/api/v1/dashboard/tag',
    search: '/api/v1/tag/search'
  }
};



