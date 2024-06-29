import Box from '@mui/material/Box';
import { alpha, styled } from '@mui/material/styles';

import { bgGradient } from 'src/theme/styles';

import { Image } from 'src/components/image';
import { Lightbox, useLightBox } from 'src/components/lightbox';
import {
  Carousel,
  useCarousel,
  CarouselThumb,
  CarouselThumbs,
  CarouselArrowNumberButtons,
} from 'src/components/carousel';

// ----------------------------------------------------------------------

const THUMB_SIZE = 64;

const StyledThumbnailsContainer = styled('div')<{ length: number }>(({ length, theme }) => ({
  position: 'relative',
  margin: theme.spacing(0, 'auto'),
  '& .slick-slide': {
    lineHeight: 0,
  },

  ...(length === 1 && {
    maxWidth: THUMB_SIZE * 1 + 16,
  }),

  ...(length === 2 && {
    maxWidth: THUMB_SIZE * 2 + 32,
  }),

  ...((length === 3 || length === 4) && {
    maxWidth: THUMB_SIZE * 3 + 48,
  }),

  ...(length >= 5 && {
    maxWidth: THUMB_SIZE * 6,
  }),

  ...(length > 3 && {
    '&:before, &:after': {
      ...bgGradient({
        // direction: 'to left',
        color: `${alpha(theme.palette.background.default, 0)} 0%`,
        // endColor: `${theme.palette.background.default} 100%`,
      }),
      top: 0,
      zIndex: 9,
      content: "''",
      height: '100%',
      position: 'absolute',
      width: (THUMB_SIZE * 2) / 3,
    },
    '&:after': {
      right: 0,
      transform: 'scaleX(-1)',
    },
  }),
}));

// ----------------------------------------------------------------------

type Props = {
  images: string[];
};

export function EcommerceProductDetailsCarousel({ images }: Props) {
  const slides = images.map((slide) => ({
    src: slide,
  }));

  const lightbox = useLightBox(slides);

  const carousel = useCarousel({
    loop: true,
    thumbs: {
      slidesToShow: 'auto',
    },
  });

  return (
    <>
      <Box sx={{ mb: 2.5, position: 'relative' }}>
        <Carousel carousel={carousel} sx={{ borderRadius: 2 }}>
          {slides.map((slide, index) => (
            <Box key={slide.src} sx={{ position: 'relative' }}>
              <Image visibleByDefault alt={slide.src} src={slide.src} ratio="1/1" />
            </Box>
          ))}
        </Carousel>

        <CarouselArrowNumberButtons
          {...carousel.arrows}
          options={carousel.options}
          totalSlides={carousel.dots.dotCount}
          selectedIndex={carousel.dots.selectedIndex + 1}
          sx={{ right: 16, bottom: 16, position: 'absolute' }}
        />
      </Box>
      <StyledThumbnailsContainer length={slides.length}>
        <CarouselThumbs
          ref={carousel.thumbs.thumbsRef}
          options={carousel.options?.thumbs}
          sx={{
            width: { xs: 1, sm: 360 },
          }}
        >
          {slides.map((slide, index) => (
            <CarouselThumb
              key={slide.src}
              index={index}
              src={slide.src}
              selected={index === carousel.thumbs.selectedIndex}
              onClick={() => carousel.thumbs.onClickThumb(index)}
              sx={{
                width: { xs: 48, sm: 64 },
                height: { xs: 48, sm: 64 },
              }}
            />
          ))}
        </CarouselThumbs>
      </StyledThumbnailsContainer>

      <Lightbox
        index={lightbox.selected}
        slides={slides}
        open={lightbox.open}
        close={lightbox.onClose}
        onGetCurrentIndex={(index) => lightbox.setSelected(index)}
      />
    </>
  );
}
