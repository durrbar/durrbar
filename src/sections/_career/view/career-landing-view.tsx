'use client';

import { useGetLatestPosts } from 'src/api/blog';
import {
  _jobs,
  _brandsColor,
  _testimonials,
  _jobsByCompanies,
  _jobsByCountries,
  _jobsByCategories,
} from 'src/_mock/zone';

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

export function CareerLandingView() {
  const { latestPosts, latestPostsLoading, latestPostsEmpty } = useGetLatestPosts();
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

      <CareerOurClients brands={_brandsColor} />

      {!latestPostsLoading && !latestPostsEmpty && latestPosts && (
        <CardLatestPosts posts={latestPosts} />
      )}

      <CareerDownloadApp />

      <CareerNewsletter />
    </>
  );
}
