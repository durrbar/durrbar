import type { IPostItem, IPostItemsPagination } from 'src/types/blog';

import { paramCase } from 'src/utils/change-case';

import { _mock } from './_mock';

// ----------------------------------------------------------------------

export const POST_PUBLISH_OPTIONS = [
  {
    value: 'published',
    label: 'Published',
  },
  {
    value: 'draft',
    label: 'Draft',
  },
];

export const POST_SORT_OPTIONS = [
  { value: 'created_at', label: 'Latest' },
  { value: 'popular', label: 'Popular' },
  { value: '-created_at', label: 'Oldest' },
];

// ----------------------------------------------------------------------

const content = (name: string) => `
<p>Pellentesque posuere. Phasellus a est. Suspendisse pulvinar, augue ac venenatis condimentum, sem libero volutpat nibh, nec pellentesque velit pede quis nunc.</p>
<br/>

<p>Pellentesque posuere. Phasellus a est. Suspendisse pulvinar, augue ac venenatis condimentum, sem libero volutpat nibh, nec pellentesque velit pede quis nunc. Phasellus viverra nulla ut metus varius laoreet. Praesent egestas tristique nibh. Donec posuere vulputate arcu. Quisque rutrum.</p>
<br/>

<p>Donec posuere vulputate arcu. Quisque rutrum. Curabitur vestibulum aliquam leo. Nam commodo suscipit quam. Vestibulum ullamcorper mauris at ligula.</p>
<br/>

<p>Pellentesque posuere. Phasellus a est. Suspendisse pulvinar, augue ac venenatis condimentum, sem libero volutpat nibh, nec pellentesque velit pede quis nunc. Phasellus viverra nulla ut metus varius laoreet. Praesent egestas tristique nibh.</p>

<br/>
<br/>
<br/>
<p><img alt="alt marketing" src="/assets/images/${name}/${name}_post_01.jpg" /></p>
<br/>
<br/>
<br/>

<h4>Curabitur suscipit suscipit tellus</h4>
<br/>

<p>Donec posuere vulputate arcu. Quisque rutrum. Curabitur vestibulum aliquam leo. Nam commodo suscipit quam. Vestibulum ullamcorper mauris at ligula.</p>
<br/>

<h4>Nullam accumsan lorem in</h4>
<br/>

<p>Donec posuere vulputate arcu. Quisque rutrum. Curabitur vestibulum aliquam leo. Nam commodo suscipit quam. Vestibulum ullamcorper mauris at ligula.</p>
<br/>

<p>Donec posuere vulputate arcu. Quisque rutrum. Curabitur vestibulum aliquam leo.</p>

<br/>
<br/>
<br/>
<p><img alt="alt marketing" src="/assets/images/${name}/${name}_post_02.jpg" /></p>
<br/>
<br/>
<br/>

<p>Donec posuere vulputate arcu. Quisque rutrum. Curabitur vestibulum aliquam leo. Nam commodo suscipit quam. Vestibulum ullamcorper mauris at ligula.</p>
<br/>

<p>Pellentesque posuere. Phasellus a est. Suspendisse pulvinar, augue ac venenatis condimentum, sem libero volutpat nibh, nec pellentesque velit pede quis nunc. Phasellus viverra nulla ut metus varius laoreet. Praesent egestas tristique nibh.</p>
<br/>

<p>Donec posuere vulputate arcu. Quisque rutrum. Curabitur vestibulum aliquam leo. Nam commodo suscipit quam. Vestibulum ullamcorper mauris at ligula.</p>
`;

const base = (index: number) => ({
  id: _mock.id(index),
  title: _mock.postTitle(index),
  description: _mock.description(index),
  category: 'Marketing',
  favorited: _mock.boolean(index),
  createdAt: _mock.time(index),
  duration: '8 minutes read',
  slug: paramCase(_mock.postTitle(index)),
  metaTitle: _mock.postTitle(index),
  totalViews: 756,
  totalShares: 4657,
  totalFavorites: 4657,
  metaKeywords: 'string',
  metaDescription: _mock.description(index),
  tags: [
    {
      id: _mock.id(index),
      name: { key: 'string' },
      slug: 'string',
      type: null,
      orderColumn: 2,
      // createdAt: 2024-03-28T19:57:51.000000Z,
      // updatedAt: 2024-03-28T19:57:51.000000Z,
      pivot: {
        taggablType: 'string',
        taggableId: 'string',
        tagId: 'string',
      },
    },
  ],
  author: {
    id: _mock.id(index),
    name: _mock.fullName(index),
    role: _mock.role(index),
    avatarUrl: _mock.image.avatar(index),
    quotes: 'Member since Mar 15, 2021',
    about:
      'Integer tincidunt. Nullam dictum felis eu pede mollis pretium. Maecenas ullamcorper, dui et placerat feugiat, eros pede varius nisi, condimentum viverra felis nunc et lorem.',
  },
});

// ----------------------------------------------------------------------

export const _posts: IPostItem[] = [...Array(12)].map((_, index) => {
  const publish = index % 3 ? 'published' : 'draft';

  return {

    content: content('travel'),
    coverUrl: _mock.image.course(index),
    heroUrl: `/assets/images/course/course_post_hero.jpg`,
    publish,
    totalComments: 4657,
    comments: {
      data: [
        {
          id: _mock.id(index),
          content: 'string',
          createdAt: _mock.time(index),
          user: {
            id: _mock.id(index),
            name: _mock.fullName(index),
            avatarUrl: _mock.image.avatar(index),
          },
          userId: _mock.id(index),
          // replies: (ICommentItem & { tagUser?: string })[];
        },
      ],
      meta: {
        total: 45,
        perPage: 10,
        currentPage: 1,
        lastPage: 5,
        firstPageUrl: 'string',
        lastPageUrl: 'string',
        nextPageUrl: 'string',
        prevPageUrl: 'string',
      },
    },
    ...base(index),
  }
});

export const _postsPagination: IPostItemsPagination = {
  data: _posts,
  meta: {
    total: 45,
    perPage: 10,
    currentPage: 1,
    lastPage: 5,
    firstPageUrl: 'string',
    lastPageUrl: 'string',
    nextPageUrl: 'string',
    prevPageUrl: 'string',
  },
}
