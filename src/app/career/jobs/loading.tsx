'use client';

import { Box, Container } from '@mui/material';

import { CareerJobItemSkeleton } from 'src/sections/_career/list/career-job-item-skeleton';

export default function loading() {
  return (
    <Container>
      <Box
        sx={{
          columnGap: 4,
          display: 'grid',
          rowGap: { xs: 4, md: 5 },
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
        }}
      >
        {[...Array(9)].map((_, index) => (
          <CareerJobItemSkeleton key={index} />
        ))}
      </Box>
    </Container>
  );
}
