import type { IPagination } from 'src/types/common';
import type { IProductItem, IProductItemsPagination } from 'src/types/product';

import { _mock } from './_mock';
import { _tags } from './assets';


// ----------------------------------------------------------------------

// Define the number of products per page
const PRODUCTS_PER_PAGE = 10;

// ----------------------------------------------------------------------

const IMAGES = [...Array(8)].map((_, index) => _mock.image.product(index));

export const PRODUCT_GENDER_OPTIONS = [
  { label: 'Men', value: 'Men' },
  { label: 'Women', value: 'Women' },
  { label: 'Kids', value: 'Kids' },
];

export const PRODUCT_CATEGORY_OPTIONS = ['Shose', 'Apparel', 'Accessories'];

export const PRODUCT_RATING_OPTIONS = ['up4Star', 'up3Star', 'up2Star', 'up1Star'];

export const COLORS = [
  '#00AB55',
  '#000000',
  '#FFFFFF',
  '#FFC0CB',
  '#FF4842',
  '#1890FF',
  '#94D82D',
  '#FFC107',
];

export const PRODUCT_COLOR_NAME_OPTIONS = [
  { value: 'red', label: 'Red' },
  { value: 'blue', label: 'Blue' },
  { value: 'cyan', label: 'Cyan' },
  { value: 'green', label: 'Green' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'violet', label: 'Violet' },
  { value: 'black', label: 'Black' },
  { value: 'white', label: 'White' },
];

export const PRODUCT_SIZE_OPTIONS = [
  { value: '7', label: '7' },
  { value: '8', label: '8' },
  { value: '8.5', label: '8.5' },
  { value: '9', label: '9' },
  { value: '9.5', label: '9.5' },
  { value: '10', label: '10' },
  { value: '10.5', label: '10.5' },
  { value: '11', label: '11' },
  { value: '11.5', label: '11.5' },
  { value: '12', label: '12' },
  { value: '13', label: '13' },
];

export const SIZES = ['6', '7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '13'];

const ATTACHMENTS = [...Array(20)].map((_, index) => _mock.image.product(index));

const REVIEWS = [...Array(8)].map((_, index) => ({
  id: _mock.id(index),
  name: _mock.fullName(index),
  postedAt: _mock.time(index),
  comment: _mock.sentence(index),
  isPurchased: _mock.boolean(index),
  rating: _mock.number.rating(index),
  avatarUrl: _mock.image.avatar(index),
  helpful: _mock.number.nativeL(index),
  attachments:
    (index === 1 && ATTACHMENTS.slice(0, 1)) ||
    (index === 3 && ATTACHMENTS.slice(2, 4)) ||
    (index === 5 && ATTACHMENTS.slice(5, 8)) ||
    [],
}));

export const PRODUCT_STOCK_OPTIONS = [
  { value: 'in stock', label: 'In stock' },
  { value: 'low stock', label: 'Low stock' },
  { value: 'out of stock', label: 'Out of stock' },
];

export const PRODUCT_PUBLISH_OPTIONS = [
  {
    value: 'published',
    label: 'Published',
  },
  {
    value: 'draft',
    label: 'Draft',
  },
];

export const PRODUCT_SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'priceDesc', label: 'Price: High - Low' },
  { value: 'priceAsc', label: 'Price: Low - High' },
];

export const PRODUCT_CATEGORY_GROUP_OPTIONS = [
  { group: 'Clothing', classify: ['Shirts', 'T-shirts', 'Jeans', 'Leather', 'Accessories'] },
  { group: 'Tailored', classify: ['Suits', 'Blazers', 'Trousers', 'Waistcoats', 'Apparel'] },
  { group: 'Accessories', classify: ['Shoes', 'Backpacks and bags', 'Bracelets', 'Face masks'] },
];

export const PRODUCT_CHECKOUT_STEPS = ['Cart', 'Billing & address', 'Payment'];

const NEW_LABELS = [...Array(20)].map((_, index) => ({
  enabled: [1, 2, 3].includes(index),
  content: 'NEW',
}));

const SALE_LABELS = [...Array(20)].map((_, index) => ({
  enabled: [4, 5].includes(index),
  content: 'SALE',
}));

const RATINGS = [...Array(5)].map((_, index) => ({
  name: `${index + 1} Star`,
  count: _mock.number.nativeL(index),
}));

// ----------------------------------------------------------------------

const NAME = [
  'Apple iPhone',
  'Samsung Galaxy',
  'Nike Air Max',
  'Adidas Ultraboost',
  'Sony PlayStation',
  'Microsoft Surface',
  'Tesla Model S',
  'Amazon Echo',
  'Google Pixel',
  'Bose QuietComfort',
  'Canon EOS',
  'HP Spectre',
  'LG OLED',
  'Rolex Submariner',
  'Chanel No.5',
  'Louis Vuitton Speedy',
  'Gucci Ace',
  'Ray-Ban Aviator',
  'Herschel Little America',
  'Le Creuset Dutch Oven',
  'Yeti Tumbler',
  'Patagonia Nano Puff',
  'Lululemon Align Leggings',
  'Allbirds Wool Runners',
];

export const CATEGORIES = [
  'Electronics',
  'Fashion and Apparel',
  'Home and Garden',
  'Beauty and Personal Care',
  'Health and Wellness',
  'Toys and Games',
  'Sports and Outdoors',
  'Baby and Kids',
  'Automotive and Industrial',
  'Pet Supplies',
  'Food and Beverage',
  'Office and School Supplies',
  'Jewelry and Accessories',
  'Arts and Crafts',
  'Books and Media',
  'Travel and Luggage',
  'Gifts and Flowers',
  'Musical Instruments',
  'Party Supplies',
  'Business and Industrial Supplies',
  'Tools and Hardware',
  'Electronics Accessories',
  'Furniture and Decor',
  'Computer and Software',
];

const DESCRIPTION = `
<p>Aenean viverra rhoncus pede. Etiam feugiat lorem non metus. Quisque malesuada placerat nisl.</p>

<br/>
<ul>
  <li> Updated with a more matte texture, perfect for casual styling. </li>
  <li> Durable water-repellent coating. </li>
  <li> dsdsds </li>
  <li> dsdsds </li>
  <li> Anti-static lining. </li>
</ul>
<br/>

<p>Living in today’s metropolitan world of cellular phones, mobile computers and other high-tech gadgets is not just hectic but very impersonal. We make money and then invest our time and effort in making more money..</p>
`;

// ----------------------------------------------------------------------

export const _productsTable = [...Array(12)].map((_, index) => ({
  id: _mock.id(index),
  orderId: `#011120${index + 1}`,
  item: NAME[index],
  deliveryDate: _mock.time(index),
  price: _mock.number.price(index),
  status: ['Completed', 'To Process', 'Cancelled', 'Return'][index] || 'Completed',
}));

export const _productsCarousel = [...Array(4)].map((_, index) => ({
  id: _mock.id(index),
  title: _mock.productName(index),
  caption: _mock.description(index),
  coverUrl: _mock.image.product(index),
  label: 'Opening Sale Discount 50%',
}));

export const _productsCompare = [
  'Apple iPhone 12 Pro',
  'Apple iPhone 13 Pro',
  'Apple iPhone 14 Pro',
].map((name, index) => ({
  id: _mock.id(index),
  name,
  price: _mock.number.price(index),
  coverUrl: _mock.image.product(4),
  ratingNumber: _mock.number.rating(index),
  details: (index === 0 && [
    'Super Retina XDR (OLED)',
    'Up to 29 hours video playback',
    'A14 Bionic',
    'True Tone',
    'IP68',
    '2017',
  ]) || ['Super Retina XDR (OLED)', '', 'A14 Bionic', '', 'IP68', '2017'],
}));

export const _products: IProductItem[] = [...Array(20)].map((_, index) => {
  const publish = index % 3 ? 'published' : 'draft';

  const category = (index % 2 && 'Shose') || (index % 3 && 'Apparel') || 'Accessories';

  const gender = (index % 2 && ['Men']) || (index % 3 && ['Women', 'Kids']) || ['Kids'];

  const available = (index % 2 && 72) || (index % 3 && 10) || 0;

  const inventoryType = (index % 2 && 'in stock') || (index % 3 && 'low stock') || 'out of stock';

  const priceSale = index % 3 ? undefined : _mock.number.price(index);

  return {
    id: _mock.id(index),
    gender,
    publish,
    category,
    available,
    priceSale,
    taxes: 10,
    quantity: 80,
    sizes: SIZES,
    inventoryType,
    images: IMAGES,
    ratings: RATINGS,
    reviews: REVIEWS,
    tags: _tags.slice(0, 5),
    code: `38BEE27${index}`,
    description: DESCRIPTION,
    newLabel: NEW_LABELS[index],
    sku: `WW75K521${index}YW/SV`,
    createdAt: _mock.time(index),
    saleLabel: SALE_LABELS[index],
    name: _mock.productName(index),
    price: _mock.number.price(index),
    coverUrl: _mock.image.product(index),
    totalRatings: _mock.number.rating(index),
    totalSold: _mock.number.nativeM(index + 1),
    totalReviews: _mock.number.nativeL(index + 1),
    subDescription:
      'Featuring the original ripple design inspired by Japanese bullet trains, the Nike Air Max 97 lets you push your style full-speed ahead.',
    colors:
      (index === 0 && COLORS.slice(0, 2)) ||
      (index === 1 && COLORS.slice(1, 3)) ||
      (index === 2 && COLORS.slice(2, 4)) ||
      (index === 3 && COLORS.slice(3, 6)) ||
      //
      (index === 4 && COLORS.slice(4, 6)) ||
      (index === 5 && COLORS.slice(5, 6)) ||
      (index === 6 && COLORS.slice(0, 2)) ||
      (index === 7 && COLORS.slice(4, 6)) ||
      //
      (index === 8 && COLORS.slice(2, 4)) ||
      (index === 9 && COLORS.slice(2, 6)) ||
      (index === 10 && COLORS.slice(3, 6)) ||
      (index === 11 && COLORS.slice(2, 6)) ||
      //
      (index === 12 && COLORS.slice(2, 7)) ||
      (index === 13 && COLORS.slice(4, 7)) ||
      (index === 14 && COLORS.slice(0, 2)) ||
      (index === 15 && COLORS.slice(5, 8)) ||
      //
      (index === 16 && COLORS.slice(4, 6)) ||
      (index === 17 && COLORS.slice(5, 6)) ||
      (index === 18 && COLORS.slice(0, 2)) ||
      (index === 19 && COLORS.slice(4, 6)) ||
      COLORS.slice(2, 6),
  };
});

export const _productsPagination = (page: number = 1): IProductItemsPagination => {
  const totalProducts = _products.length;
  const totalPages = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);

  // Calculate the start and end index for the current page
  const startIndex = (page - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;
  const paginatedPosts = _products.slice(startIndex, endIndex);

  // Build pagination meta
  const paginationMeta: IPagination = {
    total: totalProducts,
    perPage: PRODUCTS_PER_PAGE,
    currentPage: page,
    lastPage: totalPages,
    firstPageUrl: `/api/posts?page=1`,
    lastPageUrl: `/api/posts?page=${totalPages}`,
    nextPageUrl: page < totalPages ? `/api/posts?page=${page + 1}` : null,
    prevPageUrl: page > 1 ? `/api/posts?page=${page - 1}` : null,
  };

  return {
    data: paginatedPosts,
    meta: paginationMeta,
  };
};