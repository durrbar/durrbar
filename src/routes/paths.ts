// utils
import { paramCase } from 'src/utils/change-case';
import { _id, _postTitles } from 'src/_mock/assets';

// ----------------------------------------------------------------------

const MOCK_ID = _id[1];

const MOCK_TITLE = _postTitles[2];

const ROOTS = {
  ACCOUNT: '/account',
  AUTH: '/auth',
  CAREER: '/career',
  DASHBOARD: '/dashboard',
  ECOMMERCE: '/e-commerce',
  ELEARNING: '/e-learning',
  MARKETING: '/marketing',
  TRAVEL: `/travel`,
};

// ----------------------------------------------------------------------

export const paths = {

  product: {
    root: `/product`,
    checkout: `/product/checkout`,
    details: (id: string) => `/product/${id}`,
    demo: {
      details: `/product/${MOCK_ID}`,
    },
  },
  post: {
    root: `/post`,
    details: (title: string) => `/post/${paramCase(title)}`,
    demo: {
      details: `/post/${paramCase(MOCK_TITLE)}`,
    },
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
  },

  // Common
  faqs: '/faqs',
  pages: 'pages',
  page403: '/403',
  page404: '/404',
  page500: '/500',
  about: '/about-us',
  payment: '/payment',
  support: '/support',
  pricing: '/pricing',
  contact: '/contact-us',
  pricing01: '/pricing-01',
  pricing02: '/pricing-02',
  comingSoon: '/coming-soon',
  maintenance: '/maintenance',
  privacyPolicy: '/privacy-policy',
  TermsNConditions: '/terms-n-conditions',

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

  // Others
  license: 'https://material-ui.com/store/license/#i-standard-license',

  // Career
  career: {
    root: ROOTS.CAREER,
    jobs: `${ROOTS.CAREER}/jobs`,
    job: `${ROOTS.CAREER}/job`,
    posts: `${ROOTS.CAREER}/posts`,
    post: `${ROOTS.CAREER}/post`,
    about: `${ROOTS.CAREER}/about`,
    contact: `${ROOTS.CAREER}/contact`,
  },
  // Components
  components: {
    root: '/components',
    animate: '/components/animate',
    carousel: '/components/carousel',
    countUp: '/components/count-up',
    form: '/components/form-validation',
    icons: '/components/icons',
    image: '/components/image',
    label: '/components/label',
    lightbox: '/components/lightbox',
    markdown: '/components/markdown',
    megaMenu: '/components/mega-menu',
    navigation: '/components/navigation-bar',
    scroll: '/components/scroll',
    player: '/components/player',
    textMaxLine: '/components/text-max-line',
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
      details: (title: string) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}`,
      edit: (title: string) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}`,
        edit: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}/edit`,
      },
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
  // E-commerce
  eCommerce: {
    root: ROOTS.ECOMMERCE,
    products: `${ROOTS.ECOMMERCE}/products`,
    product: `${ROOTS.ECOMMERCE}/product`,
    cart: `${ROOTS.ECOMMERCE}/cart`,
    checkout: `${ROOTS.ECOMMERCE}/checkout`,
    orderCompleted: `${ROOTS.ECOMMERCE}/order-completed`,
    wishlist: `${ROOTS.ECOMMERCE}/wishlist`,
    compare: `${ROOTS.ECOMMERCE}/compare`,
  },
  // E-learning
  eLearning: {
    root: ROOTS.ELEARNING,
    courses: `${ROOTS.ELEARNING}/courses`,
    course: `${ROOTS.ELEARNING}/course`,
    posts: `${ROOTS.ELEARNING}/posts`,
    post: `${ROOTS.ELEARNING}/post`,
    about: `${ROOTS.ELEARNING}/about`,
    contact: `${ROOTS.ELEARNING}/contact`,
  },
  // Marketing
  marketing: {
    root: ROOTS.MARKETING,
    services: `${ROOTS.MARKETING}/services`,
    caseStudies: `${ROOTS.MARKETING}/case-studies`,
    caseStudy: `${ROOTS.MARKETING}/case-study`,
    posts: `${ROOTS.MARKETING}/posts`,
    post: `${ROOTS.MARKETING}/post`,
    about: `${ROOTS.MARKETING}/about`,
    contact: `${ROOTS.MARKETING}/contact`,
  },
  // Travel
  travel: {
    root: ROOTS.TRAVEL,
    tours: `${ROOTS.TRAVEL}/tours`,
    tour: `${ROOTS.TRAVEL}/tour`,
    checkout: `${ROOTS.TRAVEL}/checkout`,
    orderCompleted: `${ROOTS.TRAVEL}/order-completed`,
    posts: `${ROOTS.TRAVEL}/posts`,
    post: `${ROOTS.TRAVEL}/post`,
    about: `${ROOTS.TRAVEL}/about`,
    contact: `${ROOTS.TRAVEL}/contact`,
  },
};
