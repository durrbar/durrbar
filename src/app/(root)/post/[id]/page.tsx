// import { Metadata, ResolvingMetadata } from 'next';
import { PostDetailsHomeView } from 'src/sections/blog/view';

// type Props = {
//   params: { id: string };
//   searchParams: { [key: string]: string | string[] | undefined };
// };

// export async function generateMetadata(
//   { params, searchParams }: Props,
//   parent: ResolvingMetadata
// ): Promise<Metadata> {
//   // read route params
//   const id = params.id;

//   // fetch data
//   const response = await fetch(
//     `http://localhost:8000/api/v1/posts/9b8ddc78-9fbf-422d-9649-895ca028982c`
//   );

//   const post = await response.json();

//   // optionally access and extend (rather than replace) parent metadata
//   // const previousImages = (await parent).openGraph?.images || [];

//   return {
//     title: post.title,
//     // openGraph: {
//     //   images: ['/some-specific-page-image.jpg', ...previousImages],
//     // },
//   };
// }

// ----------------------------------------------------------------------

export const metadata = {
  title: 'The A-Z Of Event Post',
};

export default async function PostPage() {
  return <PostDetailsHomeView />;
}
