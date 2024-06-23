'use client';

import AboutHero from '../about/about-hero';
import ElearningAbout from '../about/elearning-about';
import AboutOurVision from '../about/about-our-vision';
import AboutOurMision from '../about/about-our-mission';
import AboutCoreValues from '../about/about-core-values';
import AboutTestimonials from '../about/about-testimonials';
import ElearningAboutHero from '../about/elearning-about-hero';

// ----------------------------------------------------------------------

export default function AboutView() {
  return (
    <>
      <AboutHero />

      <ElearningAboutHero />

      <AboutCoreValues />

      <AboutOurMision />

      <AboutOurVision />

      <ElearningAbout />

      <AboutTestimonials />
    </>
  );
}
