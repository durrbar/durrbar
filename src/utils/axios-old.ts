import type { AxiosRequestConfig } from 'axios';

import axios from 'axios';

import { CONFIG } from 'src/config-global';

import { paramCase } from './change-case';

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

export const buildApiUrl = (path: string) => `${CONFIG.site.backendUrl}${path}`;

export const endpoints = {
  chat: '/api/chat',
  kanban: '/api/kanban',
  calendar: '/api/calendar',
  auth: {
    login: '/api/v1/login',
    loginCallback: '/api/v1/login/callback',
    loginProvider: (provider: string) => `/api/v1/login/redirect/${provider}`,
    register: '/api/v1/register',
    logout: '/api/v1/logout',

    forgotPassword: '/api/v1/forgot-password',
    newPassword: '/api/v1/reset-password',

    resendCodeEmailVerification: '/api/v1/email/verification-notification',

    twoFactorChallenge: '/api/v1/two-factor-challenge',

    passkeys: {
      login: '/api/v1/passkeys/login',
      confirm: '/api/v1/passkeys/confirm'
    },
  },
  user: {
    me: '/api/v1/user/me',
    address: '/api/v1/user/address',
    notifications: '/api/v1/user/notifications',
    markAllNotificationsAsRead: '/api/v1/user/notifications/mark-all-as-read',
    markNotificationAsRead: (id: string) => `/api/v1/user/notifications/notifications/${id}/mark-as-read`,

    changePassword: '/api/v1/user/password',
    confirmPasswordStatus: '/api/v1/user/confirm-password-status',

    passkeys: '/api/v1/user/passkeys',

    updatePhoto: '/api/v1/user/profile-photo',
    removePhoto: '/api/v1/user/remove-photo',
    updateProfileInfo: '/api/v1/user/profile-information',
    updatePassword: '/api/v1/user/update-password',
    confirmPassword: '/api/v1/user/confirm-password',

    twoFactorSecretKey: '/api/v1/user/two-factor-secret-key',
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
    latest: '/api/v1/posts/latest',
    search: '/api/v1/posts/search',
    featureds: '/api/v1/posts/featureds',
    details: (slug: string) => `/api/v1/posts/${paramCase(slug)}`,
    dashboard: {
      root: `/api/v1/dashboard/posts`,
      details: (id: string) => `/api/v1/dashboard/posts/${paramCase(id)}`,
    },
  },
  product: {
    root: '/api/v1/products',
    latest: '/api/v1/products/latest',
    search: '/api/v1/product/search',
    featureds: '/api/v1/products/featureds',
    details: (id: string) => `/api/v1/products/${paramCase(id)}`,
    dashboard: {
      root: `/api/v1/dashboard/products`,
      details: (id: string) => `/api/v1/dashboard/products/${paramCase(id)}`,
    },
  },
  tag: {
    list: '/api/v1/tag/list',
    dashboard: '/api/v1/dashboard/tag',
    search: '/api/v1/tag/search'
  },
  comment: {
    root: (type: string, id: string) => `/api/v1/${type}/${id}`
  },
  landing: {
    root: '/api/v1/landing'
  }
};



