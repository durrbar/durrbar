import { m } from 'framer-motion';
import { useEffect } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Image } from 'src/components/image';
import { varHover, varTranHover } from 'src/components/animate';
import { Lightbox, useLightBox } from 'src/components/lightbox';
import { Carousel, useCarousel, CarouselArrowBasicButtons } from 'src/components/carousel';

// ----------------------------------------------------------------------

type Props = {
  images: string[];
};

export function MarketingCaseStudyDetailsGallery({ images }: Props) {
  const slides = images.map((slide) => ({
    src: slide,
  }));

  const lightbox = useLightBox(slides);

  const carousel = useCarousel({
    slidesToShow: 3,
    slidesToScroll: 1,
  });

  useEffect(() => {
    if (lightbox.open) {
      // carousel.onTogo(lightbox.selected);
    }
  }, [carousel, lightbox.open, lightbox.selected]);

  return (
    <>
      <Stack direction="row" justifyContent="space-between" sx={{ mt: 3, mb: 5 }}>
        <Typography variant="h4">Gallery</Typography>
        <CarouselArrowBasicButtons
          {...carousel.arrows}
          options={carousel.options}
          sx={{ color: 'primary.main' }}
        />
      </Stack>

      <Carousel carousel={carousel}>
        {slides.map((slide) => (
          <Box
            key={slide.src}
            component={m.div}
            whileHover="hover"
            sx={{ px: 1 }}
            onClick={() => lightbox.onOpen(slide.src)}
          >
            <Box sx={{ borderRadius: 2, overflow: 'hidden', cursor: 'pointer' }}>
              <m.div variants={varHover(1.25)} transition={varTranHover()}>
                <Image alt={slide.src} src={slide.src} ratio="4/3" />
              </m.div>
            </Box>
          </Box>
        ))}
      </Carousel>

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
