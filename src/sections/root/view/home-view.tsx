'use client';

import { Suspense } from 'react';

import Box from '@mui/material/Box';

import { useGetLatestPosts } from 'src/api/blog';

import { BackToTop } from 'src/components/animate/back-to-top';
import { ScrollProgress, useScrollProgress } from 'src/components/animate/scroll-progress';

import AboutTestimonials from 'src/sections/root/about/about-testimonials';
import { EcommerceLandingFeaturedProducts } from 'src/sections/_ecommerce/landing';
import { MinimalLatestPosts } from 'src/sections/blog/minimal/minimal-latest-posts';

import HomeHero from '../home/home-hero';
import HomeVideo from '../home/home-video';
import HomeMinimal from '../home/home-minimal';
import HomeSubscribe from '../home/home-subscribe';
import HomeLookingFor from '../home/home-looking-for';
import HomeBestExperience from '../home/home-best-experience';

// ----------------------------------------------------------------------

export default function HomeView() {
  const pageProgress = useScrollProgress();

  const { latestPosts, latestPostsLoading } = useGetLatestPosts();

  return (
    <>
      <ScrollProgress
        variant="linear"
        progress={pageProgress.scrollYProgress}
        sx={{ position: 'fixed' }}
      />

      <BackToTop />
      <HomeHero />

      <Box
        sx={{
          overflow: 'hidden',
          position: 'relative',
          bgcolor: 'background.default',
        }}
      >
        <HomeMinimal />

        <HomeLookingFor />

        <HomeBestExperience />
        <Suspense fallback={<p>Loading</p>}>
          <EcommerceLandingFeaturedProducts />
        </Suspense>

        <HomeVideo />

        <AboutTestimonials />

        {!latestPostsLoading && latestPosts?.length > 0 && (
          <MinimalLatestPosts
            posts={latestPosts.slice(0, 4)}
            btnText="Latest Updates"
            btnHref="/news"
          />
        )}

        <HomeSubscribe />
      </Box>
    </>
  );
}
