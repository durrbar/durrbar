import { CONFIG } from 'src/config-global';
import { getLandingIndex } from 'src/actions/landing-ssr';

import { HomeView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Durrbar - The Company of Solution',
};

export default async function HomePage() {
  const { latest, featureds } = await getLandingIndex();

  return <HomeView latestPosts={latest.slice(0, 4) ?? []} products={featureds ?? []} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
