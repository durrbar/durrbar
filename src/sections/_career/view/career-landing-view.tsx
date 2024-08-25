'use client';

import type { IPostItem } from 'src/types/blog';

import {
  _jobs,
  _brands,
  _testimonials,
  _jobsByCompanies,
  _jobsByCountries,
  _jobsByCategories,
} from 'src/_mock';

import { CardLatestPosts } from 'src/sections/blog/card/card-latest-posts';

import { CareerNewsletter } from '../career-newsletter';
import { CareerOurClients } from '../career-our-clients';
import { CareerDownloadApp } from '../career-download-app';
import { CareerLandingStep } from '../landing/career-landing-step';
import { CareerLandingHero } from '../landing/career-landing-hero';
import { CareerTestimonial } from '../testimonial/career-testimonial';
import { CareerLandingConnections } from '../landing/career-landing-connections';
import { CareerLandingTopCompanies } from '../landing/career-landing-top-companies';
import { CareerLandingFeaturedJobs } from '../landing/career-landing-featured-jobs';
import { CareerLandingForRecruiters } from '../landing/career-landing-for-recruiters';
import { CareerLandingHotCategories } from '../landing/career-landing-hot-categories';

// ----------------------------------------------------------------------

type Props = {
  latestPosts: IPostItem[]
}

export function CareerLandingView({ latestPosts }: Props) {

  return (
    <>
      <CareerLandingHero />

      <CareerLandingStep />

      <CareerLandingFeaturedJobs jobs={_jobs.slice(-6)} />

      <CareerLandingTopCompanies companies={_jobsByCompanies} />

      <CareerLandingHotCategories categories={_jobsByCategories} />

      <CareerLandingConnections countries={_jobsByCountries} />

      <CareerLandingForRecruiters />

      <CareerTestimonial testimonials={_testimonials} />

      <CareerOurClients brands={_brands} />

      {latestPosts && (
        <CardLatestPosts largePost={latestPosts[0]} smallPosts={latestPosts.slice(1, 5)} />
      )}

      <CareerDownloadApp />

      <CareerNewsletter />
    </>
  );
}
