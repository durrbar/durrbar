'use client';

import { useEffect } from 'react';

import Container from '@mui/material/Container';

import { useBoolean } from 'src/hooks/use-boolean';

import { _jobs } from 'src/_mock/zone';

import { CareerNewsletter } from '../career-newsletter';
import { CareerJobList } from '../list/career-job-list';
import { CareerFilters } from '../filters/career-filters';

// ----------------------------------------------------------------------

export function CareerJobsView() {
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

        <CareerJobList jobs={_jobs} loading={loading.value} />
      </Container>

      <CareerNewsletter />
    </>
  );
}
