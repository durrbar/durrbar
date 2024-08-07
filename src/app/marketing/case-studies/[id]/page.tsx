import type { ICaseStudy } from 'src/types/case-study';
import type { Metadata, ResolvingMetadata } from 'next';

import { CONFIG } from 'src/config-global';
import { _caseStudies, _testimonials } from 'src/_mock';
import { getCaseStudy, getSimilarCaseStudyies } from 'src/actions/case-study-ssr';

import MarketingCaseStudyView from 'src/sections/_marketing/view/marketing-case-study-view';

// ----------------------------------------------------------------------

async function findById(id: string, items: ICaseStudy[]) {
  return items.find((item) => item.id === id) as ICaseStudy;
}

type Props = {
  params: { id: string };
};

export async function generateMetadata(
  { params: { id } }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const caseStudy = await getCaseStudy(id);

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `${caseStudy.title} | Case Studies | Marketing - ${CONFIG.site.name}`,
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  };
}

export default async function MarketingCaseStudyPage({ params: { id } }: Props) {
  const caseStudy = await findById(id, _caseStudies);
  const similarCaseStudies = await getSimilarCaseStudyies();

  return (
    <MarketingCaseStudyView
      caseStudy={caseStudy}
      testimonials={_testimonials}
      similarCaseStudies={similarCaseStudies}
    />
  );
}
