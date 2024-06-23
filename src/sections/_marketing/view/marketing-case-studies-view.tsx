'use client';

import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { useGetLatestPosts } from 'src/api/blog';
import { _caseStudies, _testimonials } from 'src/_mock/zone';

import MinimalLatestPosts from 'src/sections/blog/minimal/minimal-latest-posts';

import MarketingNewsletter from '../marketing-newsletter';
import MarketingCaseStudyList from '../list/marketing-case-study-list';
import MarketingTestimonial from '../testimonial/marketing-testimonial';
import MarketingLandingFreeSEO from '../landing/marketing-landing-free-seo';

// ----------------------------------------------------------------------

export default function MarketingCaseStudiesView() {
  const { latestPosts, latestPostsLoading, latestPostsEmpty } = useGetLatestPosts();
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

        <MarketingCaseStudyList caseStudies={_caseStudies} />
      </Container>

      <MarketingTestimonial testimonials={_testimonials} />

      {!latestPostsLoading && latestPosts && latestPostsEmpty && (
        <MinimalLatestPosts posts={latestPosts} />
      )}

      <MarketingLandingFreeSEO />

      <MarketingNewsletter />
    </>
  );
}
