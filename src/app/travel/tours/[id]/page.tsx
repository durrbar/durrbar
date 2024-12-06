import type { Metadata, ResolvingMetadata } from 'next';

import { CONFIG } from 'src/config-global';
import { getTour, getSimilarTours } from 'src/actions/tour-ssr';

import { TravelTourView } from 'src/sections/_travel/view/travel-tour-view';

// ----------------------------------------------------------------------

type Props = {
  params: { id: string };
};

export async function generateMetadata(
  { params: { id } }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const tour = await getTour(id);

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `${tour.slug} | Tours | Travel - ${CONFIG.site.name}`,
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  };
}

export default async function TravelTourPage({ params: { id } }: Props) {
  const tour = await getTour(id);
  const similarTours = await getSimilarTours();

  return <TravelTourView tour={tour} similarTours={similarTours} />;
}
