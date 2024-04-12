'use client';

import { _testimonials, _marketingPosts } from 'src/_mock/zone';

import MarketingNewsletter from '../marketing-newsletter';
import MarketingServices from '../services/marketing-services';
import MarketingTestimonial from '../testimonial/marketing-testimonial';
import MarketingServicesHero from '../services/marketing-services-hero';
import MarketingLandingFreeSEO from '../landing/marketing-landing-free-seo';
import MarketingServicesInclude from '../services/marketing-services-include';
import MarketingServicesBenefits from '../services/marketing-services-benefits';
import MarketingServicesHowItWork from '../services/marketing-services-how-it-work';
import MinimalLatestPosts from 'src/sections/blog/minimal/minimal-latest-posts';

import { useGetLatestPosts } from 'src/api/blog';

// ----------------------------------------------------------------------

export default function MarketingServicesView() {
  const { latestPosts, latestPostsLoading, latestPostsEmpty } = useGetLatestPosts();
  return (
    <>
      <MarketingServicesHero />

      <MarketingServices />

      <MarketingServicesInclude />

      <MarketingServicesBenefits />

      <MarketingServicesHowItWork />

      <MarketingTestimonial testimonials={_testimonials} />

      {!latestPostsLoading && latestPosts && latestPostsEmpty && (
        <MinimalLatestPosts posts={latestPosts} />
      )}

      <MarketingLandingFreeSEO />

      <MarketingNewsletter />
    </>
  );
}
