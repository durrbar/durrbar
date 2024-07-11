import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

// import { useResponsive } from 'src/hooks/use-responsive';

import { _mock } from 'src/_mock/zone';

import { Carousel, useCarousel } from 'src/components/carousel';

import { ZoomTrendingTopicItem } from './zoom-trending-topic-item';

// ----------------------------------------------------------------------

const CATEGORIES = [
  'Marketing',
  'Community',
  'Tutorials',
  'Business',
  'Management',
  'Sports',
  'Travel',
  'Design',
];

export const TOPICS = [...Array(8)].map((_, index) => ({
  id: _mock.id(index),
  cover: _mock.image.travel(index + 4),
  totalPost: index + 10,
  category: CATEGORIES[index],
}));

// ----------------------------------------------------------------------

export function ZoomTrendingTopics() {
  // const mdUp = useResponsive('up', 'md');

  const carousel = useCarousel({
    slidesToShow: 4,
    slidesToScroll: 1,
  });

  return (
    <Box sx={{ bgcolor: 'background.neutral' }}>
      <Container
        sx={{
          py: { xs: 8, md: 10 },
        }}
      >
        <Stack
          direction="row"
          justifyContent={{ md: 'space-between' }}
          sx={{
            mb: { xs: 8, md: 10 },
          }}
        >
          <Typography variant="h3">Trending Topics</Typography>

          {/* {mdUp && <CarouselArrows onNext={carousel.onNext} onPrev={carousel.onPrev} spacing={2} />} */}
        </Stack>

        <Carousel carousel={carousel}>
          {TOPICS.map((topic) => (
            <ZoomTrendingTopicItem key={topic.id} topic={topic} />
          ))}
        </Carousel>

        {/* {!mdUp && (
          <CarouselArrowBasicButtons
            spacing={2}
            justifyContent="center"
            onClickNext={carousel.arrows.onClickNext}
            onClickPrev={carousel.arrows.onClickPrev}
            sx={{ mt: 8, width: 1 }}
          />
        )} */}
      </Container>
    </Box>
  );
}
