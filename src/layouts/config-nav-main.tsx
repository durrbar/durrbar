import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const imagePath = (name: string) => `${CONFIG.site.assetURL}/assets/images/menu/${name}`;

export const pageLinks = [
  {
    order: '1',
    subheader: 'Services',
    coverUrl: imagePath('e-commerce.webp'),
    items: [
      { title: 'E-commerce', path: paths.eCommerce.root },
      { title: 'E-commerce Products', path: paths.eCommerce.product.root },
      { title: 'E-learning', path: paths.eLearning.root },
      { title: 'E-learning Courses', path: paths.eLearning.courses.root },
      { title: 'Marketing', path: paths.marketing.root },
      { title: 'Marketing Services', path: paths.marketing.services },
      { title: 'Marketing Case Studies', path: paths.marketing.caseStudy.root },
      { title: 'Travel', path: paths.travel.root },
      { title: 'Travel Tours', path: paths.travel.tours.root },
    ],
  },
  {
    order: '4',
    subheader: 'Career',
    coverUrl: imagePath('career.webp'),
    items: [
      { title: 'Career', path: paths.career.root },
      { title: 'Jobs', path: paths.career.jobs.root },
    ],
  },
  {
    order: '3',
    subheader: 'E-learning',
    coverUrl: imagePath('e-learning.webp'),
    items: [
      { title: 'E-learning Landing', path: paths.eLearning.root },
      { title: 'Courses', path: paths.eLearning.courses.root },
    ],
  },
  {
    // isNew: true,
    order: '5',
    subheader: 'Common',
    coverUrl: imagePath('e-commerce.webp'),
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
    coverUrl: imagePath('faq.png'),
    items: [
      { title: 'FAQs', path: paths.faqs },
      { title: 'Support Center', path: paths.support.root },
    ],
  },
  {
    order: '6',
    subheader: 'More',
    coverUrl: imagePath('e-commerce.webp'),
    items: [
      { title: 'About us', path: paths.about },
      { title: 'Contact us', path: paths.contact },
      { title: 'Blog Posts', path: paths.posts.root },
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

// ----------------------------------------------------------------------

export const navData = [
  { title: 'Home', path: '/', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  {
    title: 'Pages',
    path: '/pages',
    icon: <Iconify width={22} icon="solar:file-bold-duotone" />,
    children: [
      {
        subheader: 'Other',
        items: [
          { title: 'About us', path: paths.about },
          { title: 'Contact us', path: paths.contact },
          { title: 'FAQs', path: paths.faqs },
          { title: 'Pricing', path: paths.pricing },
          { title: 'Payment', path: paths.payment },
          { title: 'Maintenance', path: paths.maintenance },
          { title: 'Coming soon', path: paths.comingSoon },
        ],
      },
      {
        subheader: 'Concepts',
        items: [
          { title: 'Shop', path: paths.eCommerce.product.root },
          { title: 'Checkout', path: paths.checkout },
          { title: 'Posts', path: paths.posts.root },
        ],
      },
      {
        subheader: 'Error',
        items: [
          { title: 'Page 403', path: paths.page403 },
          { title: 'Page 404', path: paths.page404 },
          { title: 'Page 500', path: paths.page500 },
        ],
      },
      { subheader: 'Dashboard', items: [{ title: 'Dashboard', path: CONFIG.auth.redirectPath }] },
    ],
  },
  {
    title: 'Docs',
    icon: <Iconify width={22} icon="solar:notebook-bold-duotone" />,
    path: paths.docs,
  },
];
