'use client';

import type { IJobProps } from 'src/types/zone/job';

import { useEffect } from 'react';

import Container from '@mui/material/Container';

import { useBoolean } from 'src/hooks/use-boolean';

import { CareerNewsletter } from '../career-newsletter';
import { CareerJobList } from '../list/career-job-list';
import { CareerFilters } from '../filters/career-filters';

// ----------------------------------------------------------------------

type Props = {
  jobs: IJobProps[];
};

export function CareerJobsView({ jobs }: Props) {
  const loading = useBoolean(true);

  useEffect(() => {
    const fakeLoading = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      loading.onFalse();
    };
    fakeLoading();
  }, [loading]);

  return (
    <>
      <Container>
        <CareerFilters />

        <CareerJobList jobs={jobs} loading={loading.value} />
      </Container>

      <CareerNewsletter />
    </>
  );
}
