'use client';

import type { IJobProps } from 'src/types/zone/job';

import Container from '@mui/material/Container';

import { CareerNewsletter } from '../career-newsletter';
import { CareerJobList } from '../list/career-job-list';
import { CareerFilters } from '../filters/career-filters';

// ----------------------------------------------------------------------

type Props = {
  jobs: IJobProps[];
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
