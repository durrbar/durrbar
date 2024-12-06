import type { IPostItemsPagination } from 'src/types/blog';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import { varAlpha } from 'src/theme/styles';

import { Image } from 'src/components/image';
import {
  Carousel,
  useCarousel,
  CarouselArrowFloatButtons,
  CarouselArrowBasicButtons,
} from 'src/components/carousel';

import { CarouselFeaturedPostItem } from './carousel-featured-post-item';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItemsPagination;
};

export function CarouselFeaturedPosts({ posts }: Props) {
  const carousel = useCarousel({
    slidesToShow: 1,
    slidesToScroll: 1,
  });

  return (
    <Box
      sx={{
        py: 10,
        pt: { md: 15 },
        position: 'relative',
        '& .slick-list': {
          borderRadius: 2,
        },
      }}
    >
      <Container sx={{ position: 'relative', zIndex: 9 }}>
        <Carousel carousel={carousel}>
          {posts?.data?.map((post) => <CarouselFeaturedPostItem key={post.id} post={post} />)}
        </Carousel>

        <CarouselArrowFloatButtons
          {...carousel.arrows}
          options={carousel.options}
          slotProps={{
            prevBtn: {
              sx: {
                mt: -8,
                left: 2,
                opacity: 1,
                color: 'common.white',
                bgcolor: 'primary.main',
                '&:hover': { bgcolor: 'primary.main' },
              },
            },
            nextBtn: {
              sx: {
                mt: -8,
                right: 2,
                opacity: 1,
                color: 'common.white',
                bgcolor: 'primary.main',
                '&:hover': { bgcolor: 'primary.main' },
              },
            },
          }}
        />

        <CarouselArrowBasicButtons {...carousel.arrows} options={carousel.options} />
      </Container>

      {posts?.data?.map(
        (post, index) =>
          carousel.dots.selectedIndex === index && (
            <Image
              key={post.id}
              alt="post cover"
              src={post.coverUrl}
              slotProps={{
                overlay: {
                  background: (theme) =>
                    `linear-gradient(to bottom, ${varAlpha(theme.vars.palette.common.blackChannel, 0)} 0%, ${theme.vars.palette.common.black} 75%)`,
                },
              }}
              sx={{ position: 'absolute', top: 0, width: 1, height: 1 }}
            />
          )
      )}
    </Box>
  );
}
