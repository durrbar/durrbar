'use client';

import { paths } from 'src/routes/paths';

import { endpoints } from 'src/utils/axios-old';

import { useGetPost } from 'src/actions/blog';
import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { PostNewEditForm } from '../post-new-edit-form';

// ----------------------------------------------------------------------

type Props = {
  params: { id: string };
};

export function PostEditView({ params: { id } }: Props) {

  const { post: currentPost, postLoading } = useGetPost(endpoints.post.dashboard.details(id))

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

      {!postLoading && currentPost && <PostNewEditForm currentPost={currentPost} />}
    </DashboardContent>
  );
}
