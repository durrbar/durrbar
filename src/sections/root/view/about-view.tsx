'use client';

import { AboutHero } from '../about/about-hero';
import { AboutElearning } from '../about/about-elearning';
import { AboutOurVision } from '../about/about-our-vision';
import { AboutOurMission } from '../about/about-our-mission';
import { AboutCoreValues } from '../about/about-core-values';
import { AboutTestimonials } from '../about/about-testimonials';
import { AboutOnlineCourses } from '../about/about-online-courses';

// ----------------------------------------------------------------------

export default function AboutView() {
  return (
    <>
      <AboutHero />

      <AboutOnlineCourses />

      <AboutCoreValues />

      <AboutOurMission />

      <AboutOurVision />

      <AboutElearning />

      <AboutTestimonials />
    </>
  );
}
