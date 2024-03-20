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
import HomeHero from '../home/home-hero';
import HomeVideo from '../home/home-video';
import HomeMinimal from '../home/home-minimal';
import HomeSubscribe from '../home/home-subscribe';
import HomeLookingFor from '../home/home-looking-for';
import HomeBestExperience from '../home/home-best-experience';
import AboutTestimonials from 'src/sections/root/about/about-testimonials';
import EcommerceLandingFeaturedProducts from 'src/sections/_ecommerce/landing/ecommerce-landing-featured-products';
import { useGetLatestPosts } from 'src/api/blog';
import MinimalLatestPosts from 'src/sections/root/blog/minimal/minimal-latest-posts';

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
