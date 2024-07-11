'use client';

import type { IPostItem } from 'src/types/blog';
import type { ICaseStudyProps } from 'src/types/zone/case-study';
import type { ITestimonialProps } from 'src/types/zone/testimonial';

import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { MinimalLatestPosts } from 'src/sections/blog/minimal';

import { MarketingNewsletter } from '../marketing-newsletter';
import { MarketingCaseStudyList } from '../list/marketing-case-study-list';
import { MarketingTestimonial } from '../testimonial/marketing-testimonial';
import { MarketingLandingFreeSEO } from '../landing/marketing-landing-free-seo';

// ----------------------------------------------------------------------

type Props = {
  caseStudies: ICaseStudyProps[];
  testimonials: ITestimonialProps[];
  latestPosts: IPostItem[];
};

export default function MarketingCaseStudiesView({
  caseStudies,
  latestPosts,
  testimonials,
}: Props) {
  return (
    <>
      <Container>
        <Stack
          spacing={3}
          sx={{
            py: 5,
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          <Typography variant="h2">Our Case Studies</Typography>

          <Typography sx={{ color: 'text.secondary' }}>
            Nullam tincidunt adipiscing enim.
            <br /> Mauris sollicitudin fermentum libero.
          </Typography>
        </Stack>

        <MarketingCaseStudyList caseStudies={caseStudies} />
      </Container>

      <MarketingTestimonial testimonials={testimonials} />

      {latestPosts && <MinimalLatestPosts posts={latestPosts} />}

      <MarketingLandingFreeSEO />

      <MarketingNewsletter />
    </>
  );
}
