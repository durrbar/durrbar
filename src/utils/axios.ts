import axios, { type AxiosRequestConfig } from 'axios';
// config
import { HOST_API, BACKEND_URL } from 'src/config-global';

// ----------------------------------------------------------------------

const axiosInstance = axios.create({ baseURL: HOST_API });

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong')
);

export default axiosInstance;

// ----------------------------------------------------------------------

const axiosInstanceB = axios.create({
  baseURL: BACKEND_URL,
  withCredentials: true,
});

axiosInstanceB.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong')
);

export { axiosInstanceB };

// ----------------------------------------------------------------------

export const fetcher = async (args: string | [string, AxiosRequestConfig]) => {
  const [url, config] = Array.isArray(args) ? args : [args];

  const res = await axiosInstanceB.get(url, { ...config });

  return res.data;
};

// ----------------------------------------------------------------------

export const endpoints = {
  chat: '/api/chat',
  kanban: '/api/kanban',
  calendar: '/api/calendar',
  auth: {
    laravel: {
      me: '/api/v1/user',
      login: '/api/v1/auth/login',
      loginCallback: '/api/v1/auth/login/callback',
      loginProvider: '/api/v1/auth/login/redirect/{provider}',
      register: '/api/v1/auth/register',
      logout: '/api/v1/auth/logout',
      forgotPassword: '/api/v1/auth/forgot-password',
      newPassword: '/api/v1/auth/reset-password',
      resendCodeEmailVerification: '/api/v1/auth/email/verification-notification',
    },
    me: '/api/auth/me',
    login: '/api/auth/login',
    register: '/api/auth/register',
  },
  user: {
    address: '/api/v1/user/address',
    updatePhoto: '/api/v1/user/profile-photo',
    removePhoto: '/api/v1/user/remove-photo',
    updateProfileInfo: '/api/v1/user/profile-information',
    updatePassword: '/api/v1/user/update-password',
    confirmPassword: '/api/v1/user/confirm-password',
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
    list: '/api/post/list',
    details: '/api/post/details',
    latest: '/api/post/latest',
    search: '/api/post/search',
  },
  product: {
    create: '/api/product',
    list: '/api/product/list',
    details: '/api/product/details',
    search: '/api/product/search',
  },
};



