'use client';

import AboutHero from '../about/about-hero';
import AboutOurVision from '../about/about-our-vision';
import AboutTestimonials from '../about/about-testimonials';
import AboutCoreValues from '../about/about-core-values';
import AboutOurMision from '../about/about-our-mission';
import ElearningAbout from '../about/elearning-about';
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
