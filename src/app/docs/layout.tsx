import path from 'path';

import { createJsonStructure, getAllMarkdownFiles } from 'src/utils/markdown';

import { DocsLayout } from 'src/layouts/docs/layout';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

const baseDir = path.join(process.cwd(), 'src/docs');
const markdownFiles = getAllMarkdownFiles(baseDir);
const jsonStructure = createJsonStructure(markdownFiles, baseDir);

export default function Layout({ children }: Props) {
  return <DocsLayout data={{ nav: jsonStructure }}>{children}</DocsLayout>;
}
