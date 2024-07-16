
import type { MapOfficeProps } from 'src/components/zone/map';

import type { ICountries } from './contact';
import type { IDateValue, ISocialLink } from './common';

// ----------------------------------------------------------------------


export type IJobFilterValue = string | string[];

export type IJobFilters = {
  roles: string[];
  experience: string;
  locations: string[];
  benefits: string[];
  employmentTypes: string[];
};

// ----------------------------------------------------------------------

export type IJobCandidate = {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
};

export type IJobCompany = {
  name: string;
  logo: string;
  phoneNumber?: string; // Optional, included from IJobCompany
  fullAddress?: string; // Optional, included from IJobCompany
};

export type IJobSalary = {
  type: string;
  price: number;
  negotiable: boolean;
};

export type IJobItem = {
  id: string;
  role: string;
  title: string;
  content: string;
  publish: string;
  createdAt: IDateValue;
  skills: string[];
  expiredDate: IDateValue;
  totalViews: number;
  experience: string; // Combined from both types
  salary: IJobSalary;
  benefits: string[];
  locations: string[];
  company: IJobCompany;
  employmentTypes: string[];
  workingSchedule: string[];
  candidates: IJobCandidate[];
  category?: string; // Optional, included from IJobProps
  favorited?: boolean; // Optional, included from IJobProps
  languages: string[]; // Optional, included from IJobProps
  shareLinks?: ISocialLink; // Optional, included from IJobProps
  locationMap: MapOfficeProps[]; // Optional, included from IJobProps
  urgent?: boolean; // Optional, included from IJobProps
  slug?: string; // Optional, included from IJobProps
  type?: string; // Optional, included from IJobProps
  level?: string; // Optional, included from IJobProps
  deadline?: IDateValue; // Optional, included from IJobProps
};

// ----------------------------------------------------------------------

export type IJobByCompanyProps = {
  id: string;
  name: string;
  logo: string;
  totalJobs: number;
};

export type IJobByCategoryProps = {
  id: string;
  name: string;
  icon: string;
  totalJobs: number;
};

export type IJobByCountryProps = {
  id: string;
  location: string;
  coverUrl: string;
  totalJobs: number;
};

export type IJobFiltersProps = {
  filterType: string[];
  filterLevel: string[];
  filterSalary: number[];
  filterBenefits: string[];
  filterKeyword: string | null;
  filterCategories: string | null;
  filterLocation: ICountries | null;
};