import { CONFIG } from 'src/config-global';
import { getTours } from 'src/actions/tour-ssr';

import { TravelToursView } from 'src/sections/_travel/view/travel-tours-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Tours | Travel - ${CONFIG.site.name}` };

export default async function TravelToursPage() {
  const tours = await getTours();

  return <TravelToursView tours={tours} />;
}
