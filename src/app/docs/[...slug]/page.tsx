import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

import { CONFIG } from 'src/config-global';

import { DocsLandingView } from 'src/sections/_docs/view/docs-landing-view';

// Function to construct the file path
const constructFilePath = (slug: string[]) => path.join(process.cwd(), 'src/docs', ...slug);

// Function to check if the markdown file exists
const checkFileExists = (filePath: string) =>
  fs.existsSync(`${filePath}.md`) || fs.existsSync(`${filePath}.mdx`);

// Function to capitalize the first letter of each segment in the slug
const formatTitle = (title: string) =>
  title
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

// Generate metadata for the page
export async function generateMetadata({ params }: { params: { slug: string[] } }) {
  const filePath = constructFilePath(params.slug);

  // Check if the markdown file exists
  if (!checkFileExists(filePath)) {
    return {
      title: `404 Page Not Found! | Docs - ${CONFIG.site.name}`,
    };
  }

  // Format slug segments and construct the title
  const slugTitle = params.slug.reverse().map(formatTitle).join(' | ');

  return {
    title: `${slugTitle} | Docs - ${CONFIG.site.name}`,
  };
}

// Main component for the page
export default function FaqsPage({ params: { slug } }: { params: { slug: string[] } }) {
  const filePath = constructFilePath(slug);

  // Check if the file exists
  if (!checkFileExists(filePath)) {
    return notFound(); // Handle the case when the file doesn't exist
  }

  const markdownContent = fs.readFileSync(`${filePath}.md`, 'utf-8');

  return (
    <DocsLandingView content={markdownContent} slug={slug} />
  );
}
