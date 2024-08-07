'use client';

import type { IJobItem } from 'src/types/job';

import Container from '@mui/material/Container';

import { CareerNewsletter } from '../career-newsletter';
import { CareerJobList } from '../list/career-job-list';
import { CareerFilters } from '../filters/career-filters';

// ----------------------------------------------------------------------

type Props = {
  jobs: IJobItem[];
};

export function CareerJobsView({ jobs }: Props) {
  return (
    <>
      <Container>
        <CareerFilters />

        <CareerJobList jobs={jobs} />
      </Container>

      <CareerNewsletter />
    </>
  );
}
