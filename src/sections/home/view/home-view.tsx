'use client';

import { useScroll } from 'framer-motion';
// @mui
import Box from '@mui/material/Box';
// layouts
import MainLayout from 'src/layouts/main';
// components
import ScrollProgress from 'src/components/scroll-progress';
// mock
import { _coursePosts } from 'src/_mock/zone';
//
import HomeHero from '../home-hero';
import HomeVideo from '../home-video';
import HomeMinimal from '../home-minimal';
import HomeSubscribe from '../home-subscribe';
import HomeLookingFor from '../home-looking-for';
import HomeBestExperience from '../home-best-experience';
import AboutTestimonials from 'src/sections/about/about-testimonials';
import TravelLatestPosts from 'src/sections/zone/blog/travel/travel-latest-posts';
import EcommerceLandingFeaturedProducts from 'src/sections/zone/_ecommerce/landing/ecommerce-landing-featured-products';
import StandardLatestPosts from 'src/sections/zone/blog/standard/standard-latest-posts';
import { useGetLatestPosts } from 'src/api/blog';
import MinimalLatestPosts from 'src/sections/zone/blog/minimal/minimal-latest-posts';

// ----------------------------------------------------------------------

export default function HomeView() {
  const { scrollYProgress } = useScroll();

  const { latestPosts, latestPostsLoading } = useGetLatestPosts();

  return (
    <MainLayout>
      <ScrollProgress scrollYProgress={scrollYProgress} />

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

        <EcommerceLandingFeaturedProducts />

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
    </MainLayout>
  );
}
