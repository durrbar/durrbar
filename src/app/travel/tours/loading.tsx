'use client';

import { Box, Container } from '@mui/material';

import { TravelTourItemSkeleton } from 'src/sections/_travel/list/travel-tour-item-skeleton';

export default function Loading() {
  return (
    <Container>
      <Box
        sx={{
          columnGap: 3,
          display: 'grid',
          rowGap: { xs: 4, md: 5 },
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
        }}
      >
        {[...Array(12)].map((_, index) => (
          <TravelTourItemSkeleton key={index} />
        ))}
      </Box>
    </Container>
  );
}
