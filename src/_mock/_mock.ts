import { fSub } from 'src/utils/format-time';

import { CONFIG } from 'src/config-global';

import {
  _id,
  _ages,
  _roles,
  _prices,
  _emails,
  _ratings,
  _nativeS,
  _nativeM,
  _nativeL,
  _percents,
  _booleans,
  _sentences,
  _lastNames,
  _fullNames,
  _tourNames,
  _jobTitles,
  _taskNames,
  _postTitles,
  _firstNames,
  _fullAddress,
  _courseNames,
  _courseTitle,
  _companyNames,
  _productNames,
  _descriptions,
  _phoneNumbers,
  _testimonialReviews,
} from './assets';

// ----------------------------------------------------------------------
const { assetURL } = CONFIG.site;

export const _mock = {
  id: (index: number) => _id[index],
  time: (index: number) => fSub({ days: index, hours: index }),
  boolean: (index: number) => _booleans[index],
  role: (index: number) => _roles[index],
  // Text
  courseNames: (index: number) => _courseNames[index],
  taskNames: (index: number) => _taskNames[index],
  postTitle: (index: number) => _postTitles[index],
  jobTitle: (index: number) => _jobTitles[index],
  tourName: (index: number) => _tourNames[index],
  productName: (index: number) => _productNames[index],
  sentence: (index: number) => _sentences[index],
  courseTitle: (index: number) => _courseTitle[index],
  description: (index: number) => _descriptions[index],
  testimonialReviews: (index: number) => _testimonialReviews[index],
  // Contact
  email: (index: number) => _emails[index],
  phoneNumber: (index: number) => _phoneNumbers[index],
  fullAddress: (index: number) => _fullAddress[index],
  // Name
  firstName: (index: number) => _firstNames[index],
  lastName: (index: number) => _lastNames[index],
  fullName: (index: number) => _fullNames[index],
  companyName: (index: number) => _companyNames[index],
  // Number
  number: {
    percent: (index: number) => _percents[index],
    rating: (index: number) => _ratings[index],
    age: (index: number) => _ages[index],
    price: (index: number) => _prices[index],
    nativeS: (index: number) => _nativeS[index],
    nativeM: (index: number) => _nativeM[index],
    nativeL: (index: number) => _nativeL[index],
  },
  // Image
  image: {
    cover: (index: number) => `${assetURL}/assets/images/cover/cover-${index + 1}.webp`,
    avatar: (index: number) => `${assetURL}/assets/images/avatar/avatar-${index + 1}.webp`,
    travel: (index: number) => `${assetURL}/assets/images/travel/travel-${index + 1}.webp`,
    course: (index: number) => `${assetURL}/assets/images/course/course-${index + 1}.webp`,
    company: (index: number) => `${assetURL}/assets/images/company/company-${index + 1}.webp`,
    product: (index: number) => `${assetURL}/assets/images/m-product/product-${index + 1}.webp`,
    portrait: (index: number) => `${assetURL}/assets/images/portrait/portrait-${index + 1}.webp`,
    career: (index: number) => `${assetURL}/assets/images/career/career_${index + 1}.jpg`,
    marketing: (index: number) => `${assetURL}/assets/images/marketing/marketing_${index + 1}.jpg`,
  },
  video: (index: number) =>
    [
      `https://www.dropbox.com/s/odzycivuo9cy5rg/video_01.mp4?dl=0`,
      `https://www.dropbox.com/s/7cx04n8rr4w5rbg/video_02.mp4?dl=0`,
    ][index],
};
