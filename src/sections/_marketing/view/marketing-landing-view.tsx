'use client';

import type { IPostItem } from 'src/types/blog';

import { _brands, _members, _caseStudies, _testimonials, _pricingMarketing } from 'src/_mock/zone';

import { MinimalLatestPosts } from 'src/sections/blog/minimal';

import { MarketingTeam } from '../team/marketing-team';
import { MarketingNewsletter } from '../marketing-newsletter';
import { MarketingOurClients } from '../marketing-our-clients';
import { MarketingTestimonial } from '../testimonial/marketing-testimonial';
import { PricingMarketing } from '../../pricing/marketing/pricing-marketing';
import {
  MarketingLandingHero,
  MarketingLandingFaqs,
  MarketingLandingAbout,
  MarketingLandingProcess,
  MarketingLandingFreeSEO,
  MarketingLandingServices,
  MarketingLandingCaseStudies,
} from '../landing';

// ----------------------------------------------------------------------

type Props = {
  latestPosts: IPostItem[]
}

export default function MarketingLandingView({ latestPosts }: Props) {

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

      {latestPosts && (
        <MinimalLatestPosts posts={latestPosts} />
      )}

      <MarketingLandingFreeSEO />

      <MarketingNewsletter />
    </>
  );
}
