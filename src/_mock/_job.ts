import type { IJobItem } from 'src/types/job';

import { fSub } from 'src/utils/format-time';

import { CONFIG } from 'src/config-global';
import { countries } from 'src/assets/data';

import { _mock } from './_mock';
import { _tags } from './assets';

// ----------------------------------------------------------------------

export const JOB_DETAILS_TABS = [
  { value: 'content', label: 'Job Content' },
  { value: 'candidates', label: 'Candidates' },
];

export const JOB_SKILL_OPTIONS = [
  'UI',
  'UX',
  'Html',
  'JavaScript',
  'TypeScript',
  'Communication',
  'Problem Solving',
  'Leadership',
  'Time Management',
  'Adaptability',
  'Collaboration',
  'Creativity',
  'Critical Thinking',
  'Technical Skills',
  'Customer Service',
  'Project Management',
  'Problem Diagnosis',
];

export const JOB_WORKING_SCHEDULE_OPTIONS = [
  'Monday to Friday',
  'Weekend availability',
  'Day shift',
];

export const JOB_EMPLOYMENT_TYPE_OPTIONS = [
  { value: 'Full-time', label: 'Full-time' },
  { value: 'Part-time', label: 'Part-time' },
  { value: 'On Demand', label: 'On Demand' },
  { value: 'Negotiable', label: 'Negotiable' },
];

export const JOB_EXPERIENCE_OPTIONS = [
  { value: 'No experience', label: 'No experience' },
  { value: '1 year exp', label: '1 year exp' },
  { value: '2 year exp', label: '2 year exp' },
  { value: '> 3 year exp', label: '> 3 year exp' },
];

export const JOB_BENEFIT_OPTIONS = [
  { value: 'Free parking', label: 'Free parking' },
  { value: 'Bonus commission', label: 'Bonus commission' },
  { value: 'Travel', label: 'Travel' },
  { value: 'Device support', label: 'Device support' },
  { value: 'Health care', label: 'Health care' },
  { value: 'Training', label: 'Training' },
  { value: 'Retirement Plans', label: 'Retirement Plans' },
  { value: 'Flexible Work Schedule', label: 'Flexible Work Schedule' },
];

export const JOB_PUBLISH_OPTIONS = [
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Draft' },
];

export const JOB_SORT_OPTIONS = [
  { value: 'latest', label: 'Latest' },
  { value: 'popular', label: 'Popular' },
  { value: 'oldest', label: 'Oldest' },
];

const CANDIDATES = [...Array(12)].map((_, index) => ({
  id: _mock.id(index),
  role: _mock.role(index),
  name: _mock.fullName(index),
  avatarUrl: _mock.image.avatar(index),
}));

const CONTENT = `
<h6>Job Description</h6>
<br/>
<p>Occaecati est et illo quibusdam accusamus qui. Incidunt aut et molestiae ut facere aut. Est quidem iusto praesentium excepturi harum nihil tenetur facilis. Ut omnis voluptates nihil accusantium doloribus eaque debitis.</p>
<br/><br/>
<h6>Key Responsibilities</h6>
<br/>
<ul>
  <li>Working with agency for design drawing detail, quotation and local production.</li>
  <li>Produce window displays, signs, interior displays, floor plans and special promotions displays.</li>
  <li>Change displays to promote new product launches and reflect festive or seasonal themes.</li>
  <li>Planning and executing the open/renovation/ closing store procedure.</li>
  <li>Follow‐up store maintenance procedure and keep updating SKU In &amp; Out.</li>
  <li>Monitor costs and work within budget.</li>
  <li>Liaise with suppliers and source elements.</li>
</ul>
<br/><br/>
<h6>Why You'll Love Working Here</h6>
<br/>
<ul>
  <li>Working with agency for design drawing detail, quotation and local production.</li>
  <li>Produce window displays, signs, interior displays, floor plans and special promotions displays.</li>
  <li>Change displays to promote new product launches and reflect festive or seasonal themes.</li>
  <li>Planning and executing the open/renovation/ closing store procedure.</li>
  <li>Follow‐up store maintenance procedure and keep updating SKU In &amp; Out.</li>
  <li>Monitor costs and work within budget.</li>
  <li>Liaise with suppliers and source elements.</li>
</ul>
`;

// ----------------------------------------------------------------------

const getLocationMap = (index: number) => [
  {
    id: _mock.id(index),
    email: _mock.email(index),
    address: _mock.fullAddress(index),
    phoneNumber: _mock.phoneNumber(index),
    position: { lat: 33, lng: 65 },
  },
];

const getJobType = (index: number) => {
  if (index % 2) return 'Part time';
  if (index % 4) return 'Freelance';
  return 'Full time';
};

const getJobLevel = (index: number) => {
  if (index % 2) return 'Manager';
  if (index % 4) return 'Intern/student';
  return 'No experience';
};

const getSalary = (index: number) => ({
  type: (index % 5 && 'Custom') || 'Hourly',
  price: _mock.number.price(index),
  negotiable: _mock.boolean(index),
});

const getLocations = (index: number) => countries.slice(1, index + 2).map((option) => option.label);

export const _jobs: IJobItem[] = [...Array(12)].map((_, index) => {
  const benefits = JOB_BENEFIT_OPTIONS.map((option) => option.label);
  const publish = index % 3 ? 'published' : 'draft';
  const employmentTypes = (index % 2 && ['Part-time']) ||
    (index % 3 && ['On Demand']) ||
    (index % 4 && ['Negotiable']) || ['Full-time'];
  const experience =
    JOB_EXPERIENCE_OPTIONS.map((option) => option.label)[index] || JOB_EXPERIENCE_OPTIONS[1].label;

  return {
    id: _mock.id(index),
    role: _mock.role(index),
    type: getJobType(index),
    level: getJobLevel(index),
    skills: _tags.slice(0, 5),
    company: {
      name: _mock.companyName(index),
      logo: _mock.image.company(index),
      phoneNumber: _mock.phoneNumber(index),
      fullAddress: _mock.fullAddress(index),
    },
    benefits,
    locations: getLocations(index),
    languages: ['Russian', 'Spanish', 'English'],
    locationMap: getLocationMap(index),
    content: CONTENT,
    candidates: CANDIDATES,
    publish,
    createdAt: _mock.time(index),
    expiredDate: _mock.time(index),
    employmentTypes,
    title: _mock.jobTitle(index),
    workingSchedule: JOB_WORKING_SCHEDULE_OPTIONS.slice(0, 2),
    experience,
    category: _tags[index],
    slug: _mock.jobTitle(index),
    urgent: [1, 3].includes(index),
    favorited: [2, 4].includes(index),
    totalViews: _mock.number.nativeL(index),
    deadline: fSub({ months: index }),
    salary: getSalary(index),
    shareLinks: {
      facebook: `facebook/user-name`,
      instagram: `instagram/user-name`,
      linkedin: `linkedin/user-name`,
      twitter: `twitter/user-name`,
    },
  };
});

export const _jobsByCompanies = [...Array(12)].map((_, index) => ({
  id: _mock.id(index),
  name: _mock.companyName(index),
  logo: _mock.image.company(index),
  totalJobs: 101 + index,
}));

const ICONS = [
  `${CONFIG.site.assetURL}/assets/icons/solid-64/ic-finance.svg`,
  `${CONFIG.site.assetURL}/assets/icons/solid-64/ic-marketing-bullhorn.svg`,
  `${CONFIG.site.assetURL}/assets/icons/solid-64/ic-creativity.svg`,
  `${CONFIG.site.assetURL}/assets/icons/solid-64/ic-web-programming.svg`,
  `${CONFIG.site.assetURL}/assets/icons/solid-64/ic-chip.svg`,
  `${CONFIG.site.assetURL}/assets/icons/solid-64/ic-customer-service.svg`,
  `${CONFIG.site.assetURL}/assets/icons/solid-64/ic-stethoscope.svg`,
  `${CONFIG.site.assetURL}/assets/icons/solid-64/ic-banking.svg`,
];

export const _jobsByCategories = [...Array(8)].map((_, index) => ({
  id: _mock.id(index),
  icon: ICONS[index],
  name: [
    'Accounting / Finance',
    'Marketing',
    'Design',
    'Development',
    'IT - Hardware',
    'Customer Service',
    'Health and Care',
    'Banking',
  ][index],
  totalJobs: _mock.number.nativeM(index),
}));

export const _jobsByCountries = [...Array(12)].map((_, index) => ({
  id: _mock.id(index),
  coverUrl: _mock.image.travel(index),
  totalJobs: _mock.number.nativeM(index),
  location: countries.map((option) => option.label)[index + 1],
}));
