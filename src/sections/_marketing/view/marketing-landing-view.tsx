'use client';

import {
  _brands,
  _members,
  _caseStudies,
  _testimonials,
  _marketingPosts,
  _pricingMarketing,
} from 'src/_mock/zone';

import MarketingTeam from '../team/marketing-team';
import MarketingNewsletter from '../marketing-newsletter';
import MarketingOurClients from '../marketing-our-clients';
import MarketingLandingHero from '../landing/marketing-landing-hero';
import MarketingLandingFaqs from '../landing/marketing-landing-faqs';
import MarketingLandingAbout from '../landing/marketing-landing-about';
import MarketingTestimonial from '../testimonial/marketing-testimonial';
import PricingMarketing from '../../pricing/marketing/pricing-marketing';
import MarketingLandingProcess from '../landing/marketing-landing-process';
import MarketingLandingFreeSEO from '../landing/marketing-landing-free-seo';
import MarketingLandingServices from '../landing/marketing-landing-services';
import MarketingLandingCaseStudies from '../landing/marketing-landing-case-studies';
import MinimalLatestPosts from 'src/sections/blog/minimal/minimal-latest-posts';

import { useGetLatestPosts } from 'src/api/blog';

// ----------------------------------------------------------------------

export default function MarketingLandingView() {
  const { latestPosts, latestPostsLoading, latestPostsEmpty } = useGetLatestPosts();
  return (
    <>
      <MarketingLandingHero />

      <MarketingOurClients brands={_brands} />

      <MarketingLandingAbout />

      <MarketingLandingServices />

      <MarketingLandingProcess />

      <MarketingLandingCaseStudies caseStudies={_caseStudies.slice(-6)} />

      <MarketingTeam members={_members} />

      <PricingMarketing plans={_pricingMarketing} />

      <MarketingLandingFaqs />

      <MarketingTestimonial testimonials={_testimonials} />

      {!latestPostsLoading && latestPosts && latestPostsEmpty && (
        <MinimalLatestPosts posts={latestPosts} />
      )}

      <MarketingLandingFreeSEO />

      <MarketingNewsletter />
    </>
  );
}
