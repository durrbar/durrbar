'use client';

import { Box, Stack, Container, Typography } from '@mui/material';

import { ElearningCourseItemSkeleton } from 'src/sections/_elearning/list';

export default function Loading() {
  return (
    <Container>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          py: 5,
        }}
      >
        <Typography variant="h2">Courses</Typography>
      </Stack>

      <Stack direction={{ xs: 'column', md: 'row' }}>
        <Box
          sx={{
            flexGrow: 1,
            pl: { md: 8 },
            width: { md: `calc(100% - ${280}px)` },
          }}
        >
          <Stack spacing={4}>
            {[...Array(9)].map((_, index) => (
              <ElearningCourseItemSkeleton key={index} />
            ))}
          </Stack>
        </Box>
      </Stack>
    </Container>
  );
}
