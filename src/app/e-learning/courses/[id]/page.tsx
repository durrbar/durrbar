import type { Metadata, ResolvingMetadata } from 'next';

import { CONFIG } from 'src/config-global';
import { getCourse, getSimilarCourses } from 'src/actions/course-ssr';

import ElearningCourseView from 'src/sections/_elearning/view/elearning-course-view';

// ----------------------------------------------------------------------

type Props = {
  params: { id: string };
};

export async function generateMetadata(
  { params: { id } }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const course = await getCourse(id);

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `${course.slug} | Courses | E-learning - ${CONFIG.site.name}`,
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  };
}

export default async function ElearningCoursePage({ params: { id } }: Props) {
  const course = await getCourse(id);
  const courseSimilar = await getSimilarCourses();

  return <ElearningCourseView course={course} courseSimilar={courseSimilar} />;
}
