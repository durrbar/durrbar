import type { IDateValue } from '../common';
import type { ISocialLinks } from './socials';

// ----------------------------------------------------------------------

export type ICaseStudyProps = {
  id: string;
  title: string;
  content: string;
  heroUrl: string;
  createdAt: IDateValue;
  website: string;
  category: string;
  coverUrl: string;
  description: string;
  galleryImgs: string[];
  socialLinks?: ISocialLinks;
};
