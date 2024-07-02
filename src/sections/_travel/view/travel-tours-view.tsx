'use client';

import type { ITourProps } from 'src/types/zone/tour';

import { useEffect } from 'react';

import Container from '@mui/material/Container';

import { useBoolean } from 'src/hooks/use-boolean';

import { TravelNewsletter } from '../travel-newsletter';
import { TravelTourList } from '../list/travel-tour-list';
import { TravelFilters } from '../filters/travel-filters';

// ----------------------------------------------------------------------

type Props = {
  tours: ITourProps[];
};

export function TravelToursView({ tours }: Props) {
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
        <TravelFilters
          sx={{
            mt: 5,
            mb: { xs: 5, md: 10 },
          }}
        />

        <TravelTourList tours={tours} loading={loading.value} />
      </Container>

      <TravelNewsletter />
    </>
  );
}
