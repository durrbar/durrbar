import { _testimonials } from 'src/_mock';
import { CONFIG } from 'src/config-global';
import { getLatestPosts } from 'src/actions/blog-ssr';
import { getCaseStudyies } from 'src/actions/case-study-ssr';

import MarketingCaseStudiesView from 'src/sections/_marketing/view/marketing-case-studies-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Case Studies | Marketing - ${CONFIG.site.name}` };

export default async function MarketingCaseStudiesPage() {
  const { latest } = await getLatestPosts();
  const caseStudies = await getCaseStudyies();

  return (
    <MarketingCaseStudiesView
      caseStudies={caseStudies}
      testimonials={_testimonials}
      latestPosts={latest.slice(0, 4)}
    />
  );
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };