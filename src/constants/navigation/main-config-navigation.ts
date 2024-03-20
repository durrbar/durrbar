import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------

export const pageLinks2 = [
  {
    order: '1',
    subheader: 'Marketing',
    cover: '/assets/images/menu/menu_marketing.jpg',
    items: [
      { title: 'Marketing Landing', path: paths.marketing.root },
      { title: 'Services', path: paths.marketing.services },
      { title: 'Case Studies', path: paths.marketing.caseStudies },
      { title: 'Case Study', path: paths.marketing.caseStudy },
      { title: 'About', path: paths.marketing.about },
      { title: 'Contact', path: paths.marketing.contact },
    ],
  },
  {
    order: '2',
    subheader: 'Travel',
    cover: '/assets/images/menu/menu_travel.jpg',
    items: [
      { title: 'Travel Landing', path: paths.travel.root },
      { title: 'Tours', path: paths.travel.tours },
      { title: 'Tour', path: paths.travel.tour },
      { title: 'Checkout', path: paths.travel.checkout },
      { title: 'Order Completed', path: paths.travel.orderCompleted },
      { title: 'About', path: paths.travel.about },
      { title: 'Contact', path: paths.travel.contact },
    ],
  },
  {
    order: '6',
    subheader: 'Career',
    cover: '/assets/images/menu/menu_career.jpg',
    items: [
      { title: 'Career Landing', path: paths.career.root },
      { title: 'Jobs', path: paths.career.jobs },
      { title: 'Job', path: paths.career.job },
      { title: 'About', path: paths.career.about },
      { title: 'Contact', path: paths.career.contact },
    ],
  },
  {
    order: '3',
    subheader: 'E-learning',
    cover: '/assets/images/menu/menu_elearning.jpg',
    items: [
      { title: 'E-learning Landing', path: paths.eLearning.root },
      { title: 'Courses', path: paths.eLearning.courses },
      { title: 'Course', path: paths.eLearning.course },
      { title: 'About', path: paths.eLearning.about },
      { title: 'Contact', path: paths.eLearning.contact },
    ],
  },
  {
    // isNew: true,
    order: '5',
    subheader: 'E-commerce',
    cover: '/assets/images/menu/menu_ecommerce.jpg',
    items: [
      { title: 'E-commerce Landing', path: paths.eCommerce.root },
      { title: 'Products', path: paths.eCommerce.product.root },
      { title: 'Product', path: paths.eCommerce.product },
      { title: 'Cart', path: paths.cart },
      { title: 'Checkout', path: paths.checkout },
      { title: 'Wishlist', path: paths.wishlist },
      { title: 'Compare', path: paths.compare },
    ],
  },
  {
    order: '4',
    subheader: 'Other',
    cover: '/assets/images/menu/menu_ecommerce.jpg',
    items: [
      { title: 'About us', path: paths.about },
      { title: 'Contact us', path: paths.contact },
      { title: 'Blog Posts', path: paths.post.root },
      { title: 'FAQs', path: paths.faqs },
    ],
  },
];

export const pageLinks = [
  {
    order: '1',
    subheader: 'Services',
    cover: '/assets/images/menu/menu_ecommerce.jpg',
    items: [
      { title: 'E-commerce', path: paths.eCommerce.root },
      { title: 'E-commerce Products', path: paths.eCommerce.product.root },
      { title: 'E-learning', path: paths.eLearning.root },
      { title: 'E-learning Courses', path: paths.eLearning.courses },
      { title: 'Marketing', path: paths.marketing.root },
      { title: 'Marketing Services', path: paths.marketing.services },
      { title: 'Marketing Case Studies', path: paths.marketing.caseStudies },
      { title: 'Travel', path: paths.travel.root },
      { title: 'Travel Tours', path: paths.travel.tours },
    ],
  },
  {
    order: '4',
    subheader: 'Career',
    cover: '/assets/images/menu/menu_career.jpg',
    items: [
      { title: 'Career', path: paths.career.root },
      { title: 'Jobs', path: paths.career.jobs },
    ],
  },
  {
    order: '3',
    subheader: 'E-learning',
    cover: '/assets/images/menu/menu_elearning.jpg',
    items: [
      { title: 'E-learning Landing', path: paths.eLearning.root },
      { title: 'Courses', path: paths.eLearning.courses },
    ],
  },
  {
    // isNew: true,
    order: '5',
    subheader: 'Common',
    cover: '/assets/images/menu/menu_ecommerce.jpg',
    items: [
      { title: 'Cart', path: paths.cart },
      { title: 'Checkout', path: paths.checkout },
      { title: 'Wishlist', path: paths.wishlist },
      { title: 'Compare', path: paths.compare },
    ],
  },
  {
    order: '2',
    subheader: 'Help',
    cover: '/assets/images/menu/menu_help.jpg',
    items: [
      { title: 'FAQs', path: paths.faqs },
      { title: 'Support Center', path: paths.support.root },
    ],
  },
  {
    order: '6',
    subheader: 'More',
    cover: '/assets/images/menu/menu_ecommerce.jpg',
    items: [
      { title: 'About us', path: paths.about },
      { title: 'Contact us', path: paths.contact },
      { title: 'Blog Posts', path: paths.post.root },
      { title: 'Privacy Policy', path: paths.privacyPolicy },
      { title: 'Terms & Conditions', path: paths.TermsNConditions },
    ],
  },
];

export const navConfig = [
  { title: 'Home', path: '/' },
  {
    title: 'Pages',
    path: paths.pages,
    children: [pageLinks[0], pageLinks[1], pageLinks[2], pageLinks[3], pageLinks[4], pageLinks[5]],
  },
];


