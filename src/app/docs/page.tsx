import fs from 'fs';
import path from 'path';

import { CONFIG } from 'src/config-global';

import { DocsLandingView } from 'src/sections/_docs/view/docs-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Docs - ${CONFIG.site.name}` };

export default function FaqsPage() {
  const filePath = path.join(process.cwd(), 'src/docs', 'introduction.md');
  const markdownContent = fs.readFileSync(filePath, 'utf-8');

  return <DocsLandingView content={markdownContent} />;
}
