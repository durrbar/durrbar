import type { IDateValue } from "../common";

// ----------------------------------------------------------------------

export type ITestimonialProps = {
  id: string;
  name: string;
  role: string;
  review: string;
  avatarUrl: string;
  createdAt: IDateValue;
  ratingNumber: number;
};
