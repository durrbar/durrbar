// utils
import { paramCase } from 'src/utils/change-case';

import { _id } from 'src/_mock/assets';

// ----------------------------------------------------------------------

const MOCK_ID = _id[1];

// const MOCK_TITLE = _postTitles[2];

const ROOTS = {
  ACCOUNT: '/account',
  AUTH: '/auth',
  CAREER: '/career',
  DASHBOARD: '/dashboard',
  ECOMMERCE: '/e-commerce',
  ELEARNING: '/e-learning',
  MARKETING: '/marketing',
  SUPPORT: '/support',
  TRAVEL: `/travel`,
};

// ----------------------------------------------------------------------

export const paths = {

  post: {
    root: `/posts`,
    details: (slug: string) => `/posts/${slug}`,
  },

  // ACCOUNT
  account: {
    root: `/account`,
    address: `/account/addresses`,
    orders: `/account/orders`,
    payment: `/account/payment`,
    personal: `/account/personal`,
    security: `/account/security`,
    vouchers: `/account/vouchers`,
    wishlist: `/account/wishlist`,
  },
  // AUTH
  auth: {
    login: `${ROOTS.AUTH}/login`,
    verify: `${ROOTS.AUTH}/verify`,
    register: `${ROOTS.AUTH}/register`,
    newPassword: `${ROOTS.AUTH}/new-password`,
    forgotPassword: `${ROOTS.AUTH}/forgot-password`,
    confirmPassword: `${ROOTS.AUTH}/confirm-password`,
    twoFactorChallenge: `${ROOTS.AUTH}/two-factor-challenge`,
  },

  // ROOT
  cart: '/cart',
  checkout: '/checkout',
  compare: '/compare',
  faqs: '/faqs',
  pages: 'pages',
  page403: '/403',
  page404: '/404',
  page500: '/500',
  about: '/about-us',
  payment: '/payment',
  pricing: '/pricing',
  contact: '/contact-us',
  pricing01: '/pricing-01',
  pricing02: '/pricing-02',
  comingSoon: '/coming-soon',
  maintenance: '/maintenance',
  privacyPolicy: '/privacy-policy',
  TermsNConditions: '/terms-conditions',
  wishlist: '/wishlist',

  // Career
  career: {
    root: ROOTS.CAREER,
    job: {
      root: `${ROOTS.CAREER}/jobs`,
      details: (id: string) => `${ROOTS.CAREER}/jobs/${paramCase(id)}`,
    },
  },

  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    mail: `${ROOTS.DASHBOARD}/mail`,
    chat: `${ROOTS.DASHBOARD}/chat`,
    blank: `${ROOTS.DASHBOARD}/blank`,
    kanban: `${ROOTS.DASHBOARD}/kanban`,
    calendar: `${ROOTS.DASHBOARD}/calendar`,
    fileManager: `${ROOTS.DASHBOARD}/file-manager`,
    permission: `${ROOTS.DASHBOARD}/permission`,
    general: {
      app: `${ROOTS.DASHBOARD}/app`,
      ecommerce: `${ROOTS.DASHBOARD}/ecommerce`,
      analytics: `${ROOTS.DASHBOARD}/analytics`,
      banking: `${ROOTS.DASHBOARD}/banking`,
      booking: `${ROOTS.DASHBOARD}/booking`,
      file: `${ROOTS.DASHBOARD}/file`,
    },
    user: {
      root: `${ROOTS.DASHBOARD}/user`,
      new: `${ROOTS.DASHBOARD}/user/new`,
      list: `${ROOTS.DASHBOARD}/user/list`,
      cards: `${ROOTS.DASHBOARD}/user/cards`,
      profile: `${ROOTS.DASHBOARD}/user`,
      account: `${ROOTS.DASHBOARD}/user/account`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/user/${id}/edit`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/user/${MOCK_ID}/edit`,
      },
    },
    product: {
      root: `${ROOTS.DASHBOARD}/product`,
      new: `${ROOTS.DASHBOARD}/product/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/product/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/product/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/product/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/product/${MOCK_ID}/edit`,
      },
    },
    invoice: {
      root: `${ROOTS.DASHBOARD}/invoice`,
      new: `${ROOTS.DASHBOARD}/invoice/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/invoice/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/invoice/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}/edit`,
      },
    },
    post: {
      root: `${ROOTS.DASHBOARD}/post`,
      new: `${ROOTS.DASHBOARD}/post/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/post/${paramCase(id)}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/post/${paramCase(id)}/edit`,
    },
    order: {
      root: `${ROOTS.DASHBOARD}/order`,
      details: (id: string) => `${ROOTS.DASHBOARD}/order/${id}`,
      demo: {
        details: `${ROOTS.DASHBOARD}/order/${MOCK_ID}`,
      },
    },
    job: {
      root: `${ROOTS.DASHBOARD}/job`,
      new: `${ROOTS.DASHBOARD}/job/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/job/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/job/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/job/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/job/${MOCK_ID}/edit`,
      },
    },
    tour: {
      root: `${ROOTS.DASHBOARD}/tour`,
      new: `${ROOTS.DASHBOARD}/tour/new`,
      details: (id: string) => `${ROOTS.DASHBOARD}/tour/${id}`,
      edit: (id: string) => `${ROOTS.DASHBOARD}/tour/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/tour/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/tour/${MOCK_ID}/edit`,
      },
    },
  },

  // DOCS
  docs: {
    root: '/docs',
    introduction: '/docs/introduction',
    accounts: {
      root: '/docs/accounts',
      login: '/docs/accounts/login',
      register: '/docs/accounts/register',
      resetPassword: '/docs/accounts/reset-password'
    }
  },

  // E-commerce
  eCommerce: {
    root: ROOTS.ECOMMERCE,
    product: {
      root: `${ROOTS.ECOMMERCE}/products`,
      details: (id: string) => `${ROOTS.ECOMMERCE}/products/${paramCase(id)}`,
    }
  },

  // E-learning
  eLearning: {
    root: ROOTS.ELEARNING,
    course: {
      root: `${ROOTS.ELEARNING}/courses`,
      details: (id: string) => `${ROOTS.ELEARNING}/courses/${paramCase(id)}`,
    }
  },

  // Marketing
  marketing: {
    root: ROOTS.MARKETING,
    services: `${ROOTS.MARKETING}/services`,
    caseStudy: {
      root: `${ROOTS.MARKETING}/case-studies`,
      details: (id: string) => `${ROOTS.MARKETING}/case-studies/${paramCase(id)}`,
    }
  },

  // Support
  support: {
    root: ROOTS.SUPPORT,
    ticket: `${ROOTS.SUPPORT}/ticket`,
  },


  // Travel
  travel: {
    root: ROOTS.TRAVEL,
    tour: {
      root: `${ROOTS.TRAVEL}/tours`,
      details: (id: string) => `${ROOTS.TRAVEL}/tours/${paramCase(id)}`,
    }
  },
};
