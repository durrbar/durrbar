import { CONFIG } from 'src/config-global';
import { getJobs } from 'src/actions/job-ssr';

import { CareerJobsView } from 'src/sections/_career/view/career-jobs-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Jobs | Career - ${CONFIG.site.name}` };

export default async function CareerJobsPage() {
  const jobs = await getJobs();
  return <CareerJobsView jobs={jobs} />;
}
