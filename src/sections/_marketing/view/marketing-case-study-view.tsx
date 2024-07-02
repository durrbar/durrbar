'use client';

import type { ICaseStudyProps } from 'src/types/zone/case-study';
import type { ITestimonialProps } from 'src/types/zone/testimonial';

import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths-old';

import { Image } from 'src/components/image';
import { Markdown } from 'src/components/zone/markdown';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { MarketingNewsletter } from '../marketing-newsletter';
import { MarketingTestimonial } from '../testimonial/marketing-testimonial';
import { MarketingLandingFreeSEO } from '../landing/marketing-landing-free-seo';
import { MarketingCaseStudyListSimilar } from '../list/marketing-case-study-list-similar';
import { MarketingCaseStudyDetailsGallery } from '../details/marketing-case-study-details-gallery';
import { MarketingCaseStudyDetailsSummary } from '../details/marketing-case-study-details-summary';

// ----------------------------------------------------------------------

type Props = {
  caseStudy: ICaseStudyProps;
  testimonials: ITestimonialProps[];
  similarCaseStudies: ICaseStudyProps[];
};

export default function MarketingCaseStudyView({
  caseStudy,
  testimonials,
  similarCaseStudies,
}: Props) {
  return (
    <>
      <Container
        sx={{
          overflow: 'hidden',
          pt: 5,
          pb: { xs: 10, md: 15 },
        }}
      >
        <Image alt="hero" src={caseStudy.heroUrl} ratio="16/9" sx={{ borderRadius: 2 }} />

        <CustomBreadcrumbs
          sx={{ my: 5 }}
          links={[
            { name: 'Home', href: '/' },
            { name: 'Case Studies', href: paths.marketing.caseStudy.root },
            { name: caseStudy.title },
          ]}
        />

        <Grid container spacing={{ xs: 5, md: 8 }} direction={{ md: 'row-reverse' }}>
          <Grid xs={12} md={4}>
            <MarketingCaseStudyDetailsSummary caseStudy={caseStudy} />
          </Grid>

          <Grid xs={12} md={8}>
            <Markdown content={caseStudy.content} />
            <MarketingCaseStudyDetailsGallery images={caseStudy.galleryImgs} />
          </Grid>
        </Grid>
      </Container>

      <MarketingTestimonial testimonials={testimonials} />

      <MarketingCaseStudyListSimilar caseStudies={similarCaseStudies} />

      <MarketingLandingFreeSEO />

      <MarketingNewsletter />
    </>
  );
}
