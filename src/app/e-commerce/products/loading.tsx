'use client';

import { Box, Stack } from '@mui/material';
import Container from '@mui/material/Container';

import {
  EcommerceProductViewGridItemSkeleton,
  EcommerceProductViewListItemSkeleton,
} from 'src/sections/_ecommerce/product/item';

// ----------------------------------------------------------------------

const viewMode = 'grid';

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
        <Box
          sx={{
            flexGrow: 1,
            pl: { md: 8 },
            width: { md: `calc(100% - ${280}px)` },
          }}
        >
          {viewMode === 'grid' ? (
            <Box
              rowGap={4}
              columnGap={3}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(2, 1fr)',
                sm: 'repeat(3, 1fr)',
                md: 'repeat(4, 1fr)',
              }}
            >
              {[...Array(16)].map((_, index) => (
                <EcommerceProductViewGridItemSkeleton key={index} />
              ))}
            </Box>
          ) : (
            <Stack spacing={4}>
              {[...Array(16)].map((_, index) => (
                <EcommerceProductViewListItemSkeleton key={index} />
              ))}
            </Stack>
          )}
        </Box>
      </Stack>
    </Container>
  );
}
