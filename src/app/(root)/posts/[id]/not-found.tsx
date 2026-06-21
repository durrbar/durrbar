'use client';

import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Post Not Found!',
};

export default function NotFoundPage() {
  return (
    <Container sx={{ my: 10 }}>
      <EmptyContent
        filled
        title='Sorry, post not found!'
        description='Sorry, we couldn’t find the post you’re looking for. Perhaps you’ve mistyped the URL? Be
            sure to check your spelling.'
        action={
          <Button
            sx={{ mt: 3 }}
            component={RouterLink}
            href={paths.posts.root}
            startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
          >
            Back to List
          </Button>
        }
        sx={{
          py: 10,
          border: (theme) => `dashed 1px ${theme.vars.palette.error.main}`,
          color: (theme) => theme.vars.palette.primary.main,
        }}
      />
    </Container>
  );
}
