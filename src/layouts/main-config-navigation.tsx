import { paths } from 'src/routes/paths-old';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export const pageLinks = [
  {
    order: '1',
    subheader: 'Services',
    cover: '/assets/images/menu/menu_ecommerce.jpg',
    items: [
      { title: 'E-commerce', path: paths.eCommerce.root },
      { title: 'E-commerce Products', path: paths.eCommerce.product.root },
      { title: 'E-learning', path: paths.eLearning.root },
      { title: 'E-learning Courses', path: paths.eLearning.course.root },
      { title: 'Marketing', path: paths.marketing.root },
      { title: 'Marketing Services', path: paths.marketing.services },
      { title: 'Marketing Case Studies', path: paths.marketing.caseStudy.root },
      { title: 'Travel', path: paths.travel.root },
      { title: 'Travel Tours', path: paths.travel.tour.root },
    ],
  },
  {
    order: '4',
    subheader: 'Career',
    cover: '/assets/images/menu/menu_career.jpg',
    items: [
      { title: 'Career', path: paths.career.root },
      { title: 'Jobs', path: paths.career.job.root },
    ],
  },
  {
    order: '3',
    subheader: 'E-learning',
    cover: '/assets/images/menu/menu_elearning.jpg',
    items: [
      { title: 'E-learning Landing', path: paths.eLearning.root },
      { title: 'Courses', path: paths.eLearning.course.root },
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
  { title: 'Home', path: '/', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  {
    title: 'Pages',
    path: paths.pages,
    icon: <Iconify width={22} icon="solar:file-bold-duotone" />,
    children: [pageLinks[0], pageLinks[1], pageLinks[2], pageLinks[3], pageLinks[4], pageLinks[5]],
  },
];
