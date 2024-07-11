import type { ICourseProps } from 'src/types/zone/course';

import Stack from '@mui/material/Stack';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { ElearningCourseItem } from './elearning-course-item';

// ----------------------------------------------------------------------

type Props = {
  courses: ICourseProps[];
};

export function ElearningCourseList({ courses }: Props) {
  return (
    <>
      <Stack spacing={4}>
        {courses.map((course, index) => (
          <ElearningCourseItem key={course.id} course={course} />
        ))}
      </Stack>

      <Pagination
        count={10}
        color="primary"
        sx={{
          my: 10,
          [`& .${paginationClasses.ul}`]: {
            justifyContent: 'center',
          },
        }}
      />
    </>
  );
}
