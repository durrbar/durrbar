'use client';

import { paths } from 'src/routes/paths';
import { useParams } from 'src/routes/hooks';

import { endpoints } from 'src/utils/axios-old';

import { useGetPost } from 'src/api/blog';
import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { PostNewEditForm } from '../post-new-edit-form';

// ----------------------------------------------------------------------

export default function PostEditView() {
  const params = useParams();

  const { title } = params;

  const URL = endpoints.post.dashboard.concat('/', `${title}`);

  const { post: currentPost } = useGetPost(URL);

  return (
    <DashboardContent>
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
    </DashboardContent>
  );
}
