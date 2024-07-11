'use client';

import type { IPostItem } from 'src/types/blog';

import { _testimonials } from 'src/_mock/zone';

import { MinimalLatestPosts } from 'src/sections/blog/minimal';

import { MarketingNewsletter } from '../marketing-newsletter';
import { MarketingServices } from '../services/marketing-services';
import { MarketingTestimonial } from '../testimonial/marketing-testimonial';
import { MarketingServicesHero } from '../services/marketing-services-hero';
import { MarketingLandingFreeSEO } from '../landing/marketing-landing-free-seo';
import { MarketingServicesInclude } from '../services/marketing-services-include';
import { MarketingServicesBenefits } from '../services/marketing-services-benefits';
import { MarketingServicesHowItWork } from '../services/marketing-services-how-it-work';

// ----------------------------------------------------------------------

type Props = {
  latestPosts: IPostItem[]
}

export default function MarketingServicesView({ latestPosts }: Props) {
  return (
    <>
      <MarketingServicesHero />

      <MarketingServices />

      <MarketingServicesInclude />

      <MarketingServicesBenefits />

      <MarketingServicesHowItWork />

      <MarketingTestimonial testimonials={_testimonials} />

      {latestPosts && (
        <MinimalLatestPosts posts={latestPosts} />
      )}

      <MarketingLandingFreeSEO />

      <MarketingNewsletter />
    </>
  );
}
