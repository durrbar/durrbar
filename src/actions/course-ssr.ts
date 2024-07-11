import type { ICourseProps } from 'src/types/zone/course';

import { _courses } from 'src/_mock/zone';

// ----------------------------------------------------------------------

export async function getCourses() {
    return _courses;
}

// ----------------------------------------------------------------------

export async function getCourse(id: string) {
    return _courses.find((course) => course.id === id) as ICourseProps;
}

// ----------------------------------------------------------------------

export async function getSimilarCourses() {
    return _courses.slice(-3);
}
