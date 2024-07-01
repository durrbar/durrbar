'use client';

import { useGetLatestPosts } from 'src/api/blog';
import {
  _courses,
  _members,
  _brandsColor,
  _testimonials,
  _coursesByCategories,
} from 'src/_mock/zone';

import { StandardLatestPosts } from 'src/sections/blog/standard/standard-latest-posts';

import { ElearningTeam } from '../team/elearning-team';
import { ElearningNewsletter } from '../elearning-newsletter';
import { ElearningOurClients } from '../elearning-our-clients';
import { ElearningDownloadApp } from '../elearning-download-app';
import { ElearningLandingHero } from '../landing/elearning-landing-hero';
import { ElearningTestimonial } from '../testimonial/elearning-testimonial';
import { ElearningLandingIntroduce } from '../landing/elearning-landing-introduce';
import { ElearningLandingCategories } from '../landing/elearning-landing-categories';
import { ElearningLandingFeaturedCourses } from '../landing/elearning-landing-featured-courses';

// ----------------------------------------------------------------------

export default function ElearningLandingView() {
  const { latestPosts, latestPostsLoading, latestPostsEmpty } = useGetLatestPosts();
  return (
    <>
      <ElearningLandingHero />

      <ElearningOurClients brands={_brandsColor} />

      <ElearningLandingIntroduce />

      <ElearningLandingFeaturedCourses courses={_courses} />

      <ElearningLandingCategories categories={_coursesByCategories} />

      <ElearningTeam members={_members.slice(0, 4)} />

      <ElearningTestimonial testimonials={_testimonials} />

      {!latestPostsLoading && !latestPostsEmpty && latestPosts && (
        <StandardLatestPosts posts={latestPosts.slice(0, 3)} />
      )}

      <ElearningDownloadApp />

      <ElearningNewsletter />
    </>
  );
}
