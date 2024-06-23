'use client';

// @mui
import Container from '@mui/material/Container';

// routes
import { paths } from 'src/routes/paths';
// utils
import { useParams } from 'src/routes/hooks';

import { endpoints } from 'src/utils/axios';

// api
import { useGetPost } from 'src/api/blog';

// components
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

//
import PostNewEditForm from '../post-new-edit-form';

// ----------------------------------------------------------------------

export default function PostEditView() {
  const settings = useSettingsContext();

  const params = useParams();

  const { title } = params;

  const URL = endpoints.post.dashboard.concat('/', `${title}`);

  const { post: currentPost } = useGetPost(URL);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <CustomBreadcrumbs
        heading="Edit"
        links={[
          {
            name: 'Dashboard',
            href: paths.dashboard.root,
          },
          {
            name: 'Blog',
            href: paths.dashboard.post.root,
          },
          {
            name: currentPost?.title,
          },
        ]}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />

      <PostNewEditForm currentPost={currentPost} />
    </Container>
  );
}
