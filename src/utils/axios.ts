import axios, { type AxiosRequestConfig } from 'axios';
// config
import { HOST_API, BACKEND_URL } from 'src/config-global';

// ----------------------------------------------------------------------

const axiosInstanceB = axios.create({ baseURL: HOST_API });

axiosInstanceB.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject(error.response && { data: error.response.data, status: error.response.status } || 'Something went wrong')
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
  baseURL: BACKEND_URL,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
  },
  withCredentials: true,
  withXSRFToken: true
});

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject(error.response && { data: error.response.data, status: error.response.status } || 'Something went wrong')
);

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
    loginProvider: '/api/v1/auth/login/redirect/{provider}',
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
  cloudinary: {
    upload: '/api/cloudinary/upload'
  },
  mail: {
    list: '/api/mail/list',
    details: '/api/mail/details',
    labels: '/api/mail/labels',
  },
  post: {
    main: '/api/v1/posts',
    list: '/api/post/list',
    details: '/api/post/details',
    latest: '/api/v1/post/latest',
    search: '/api/post/search',
    featureds: '/api/v1/post/featureds'
  },
  product: {
    create: '/api/product',
    list: '/api/product/list',
    details: '/api/product/details',
    search: '/api/product/search',
  },
};



