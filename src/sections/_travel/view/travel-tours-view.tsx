'use client';

import type { ITourProps } from 'src/types/zone/tour';

import Container from '@mui/material/Container';

import { TravelNewsletter } from '../travel-newsletter';
import { TravelTourList } from '../list/travel-tour-list';
import { TravelFilters } from '../filters/travel-filters';

// ----------------------------------------------------------------------

type Props = {
  tours: ITourProps[];
};

export function TravelToursView({ tours }: Props) {
  return (
    <>
      <Container>
        <TravelFilters
          sx={{
            mt: 5,
            mb: { xs: 5, md: 10 },
          }}
        />

        <TravelTourList tours={tours} />
      </Container>

      <TravelNewsletter />
    </>
  );
}
