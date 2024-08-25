import type { Metadata, ResolvingMetadata } from 'next';

import { CONFIG } from 'src/config-global';
import { getJob, getSimilarJobs } from 'src/actions/job-ssr';

import { CareerJobView } from 'src/sections/_career/view/career-job-view';

// ----------------------------------------------------------------------

type Props = {
  params: { id: string };
};

export async function generateMetadata(
  { params: { id } }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const job = await getJob(id);

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `${job.slug} | Jobs | Career - ${CONFIG.site.name}`,
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  };
}

export default async function CareerJobPage({ params: { id } }: Props) {
  const job = await getJob(id);
  const similarJobs = await getSimilarJobs();

  return <CareerJobView job={job} relatedJobs={similarJobs} jobsFromCompany={similarJobs} />;
}
