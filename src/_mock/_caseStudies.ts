import { CONFIG } from 'src/config-global';

import { _mock } from './_mock';
import { _tags } from './assets';

// ----------------------------------------------------------------------

const TITLE = [
  'Bank of America',
  'Technology Nixon',
  'Turn Key Smart',
  'Digital Shose',
  'Action Car',
  'The Zone UI',
  'Minimal UI',
  'Network Firefox',
];

const CONTENT = `
<h4>Project Brief</h4>
<br/>
<p>Nullam tincidunt adipiscing enim. Mauris sollicitudin fermentum libero. Pellentesque auctor neque nec urna. Sed fringilla mauris sit amet nibh. Phasellus viverra nulla ut metus varius laoreet.</p>

<br/>
<br/>

<h4>How We Work</h4>
<br/>
<p>Nullam tincidunt adipiscing enim. Mauris sollicitudin fermentum libero. Pellentesque auctor neque nec urna. Sed fringilla mauris sit amet nibh. Phasellus viverra nulla ut metus varius laoreet.</p>
<br/>
<ul>
    <li>Medical Assistant</li>
    <li>Web Designer</li>
    <li>Dog Trainer</li>
    <li>Nursing Assistant</li>
    <li>President of Sales</li>
</ul>

<br/>
<br/>
<h4>Results</h4>
<br/>
<p>Nullam tincidunt adipiscing enim. Mauris sollicitudin fermentum libero. Pellentesque auctor neque nec urna. Sed fringilla mauris sit amet nibh. Phasellus viverra nulla ut metus varius laoreet.</p>
<ul>
    <li>Medical Assistant</li>
    <li>Web Designer</li>
    <li>Dog Trainer</li>
    <li>Nursing Assistant</li>
    <li>President of Sales</li>
</ul>
`;

const getCategory = (index: number) => {
  if ([1, 2].includes(index)) return _tags[1];
  if ([3, 4].includes(index)) return _tags[2];
  if ([5, 6].includes(index)) return _tags[3];
  return _tags[0];
};

const getGalleryImgs = () => [...Array(6)].map((_, index) => _mock.image.marketing(index));

export const _caseStudies = TITLE.map((_, index) => ({
  id: _mock.id(index),
  content: CONTENT,
  title: TITLE[index],
  category: getCategory(index),
  createdAt: _mock.time(index),
  website: 'https://example.com/',
  description: _mock.description(index),
  heroUrl: `${CONFIG.site.assetURL}/assets/images/marketing/marketing-large-1.webp`,
  coverUrl: _mock.image.marketing(index),
  how_we_work:
    'Nullam tincidunt adipiscing enim. Mauris sollicitudin fermentum libero. Pellentesque auctor neque nec urna. Sed fringi',
  results:
    'Nullam tincidunt adipiscing enim. Mauris sollicitudin fermentum libero. Pellentesque auctor neque nec urna. Sed fringi',
  galleryImgs: getGalleryImgs(),
}));
