import { CONFIG } from 'src/config-global';
import { getCourses } from 'src/actions/course-ssr';

import ElearningCoursesView from 'src/sections/_elearning/view/elearning-courses-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Courses | E-learning - ${CONFIG.site.name}` };

export default async function ElearningCoursesPage() {
  const courses = await getCourses();
  return <ElearningCoursesView courses={courses} />;
}
