import type { ITeamMemberProps } from 'src/types/zone/team';

import { useRef } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { useResponsive } from 'src/hooks/use-responsive';
import { useBoundingClientRect } from 'src/hooks/use-bounding-client-rect';

import { varAlpha, bgGradient } from 'src/theme/styles';

import {
  Carousel,
  useCarousel,
  CarouselDotButtons,
  CarouselArrowBasicButtons,
} from 'src/components/carousel';

import { MarketingTeamItem } from './marketing-team-item';

// ----------------------------------------------------------------------

type Props = {
  members: ITeamMemberProps[];
};

export function MarketingTeam({ members }: Props) {
  const theme = useTheme();

  const mdUp = useResponsive('up', 'md');

  const carousel = useCarousel({
    slidesToShow: 4,
    slidesToScroll: 1,
  });

  const containerRef = useRef<HTMLDivElement>(null);

  const container = useBoundingClientRect(containerRef);

  const offsetLeft = container?.left;

  return (
    <Box
      sx={{
        ...bgGradient({
          color: `0deg, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.8)}, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.8)}`,
          imgUrl: '/assets/background/overlay_2.jpg',
        }),
        overflow: 'hidden',
        position: 'relative',
        py: { xs: 10, md: 20 },
      }}
    >
      <Container
        sx={{
          left: { md: 0 },
          right: { md: 0 },
          mb: { xs: 8, md: 0 },
          position: { xs: 'relative', md: 'absolute' },
          height: { md: 'calc(100% - 320px)' },
        }}
      >
        <Grid container spacing={3} justifyContent="space-between">
          <Grid xs={12} md={4}>
            <Stack spacing={3} sx={{ textAlign: { xs: 'center', md: 'unset' } }}>
              <Typography variant="overline" sx={{ color: 'grey.600' }}>
                Team
              </Typography>

              <Typography variant="h2" sx={{ color: 'primary.main' }}>
                Meet Our Team
              </Typography>

              <Typography sx={{ color: 'common.white' }}>
                Since wire-frame renderings are relatively simple and fast to calculate, they are
                often used in cases
              </Typography>
            </Stack>
          </Grid>

          <Grid xs={12} md={7}>
            <Box ref={containerRef} />
          </Grid>
        </Grid>

        {mdUp && (
          <CarouselArrowBasicButtons
            {...carousel.arrows}
            options={carousel.options}
            spacing={2}
            sx={{ color: 'primary.main', bottom: 0, position: 'absolute' }}
          />
        )}
      </Container>

      <Box
        sx={{
          pl: `${offsetLeft}px`,
          width: { md: `calc(100% + 120px)` },
        }}
      >
        <Carousel carousel={carousel}>
          {members.map((member) => (
            <Box
              key={member.id}
              sx={{
                ml: '-1px',
                pl: { xs: 2, md: 4 },
                pr: { xs: 2, md: 0 },
                color: 'common.white',
              }}
            >
              <MarketingTeamItem member={member} />
            </Box>
          ))}
        </Carousel>

        {!mdUp && (
          <CarouselDotButtons
            scrollSnaps={carousel.dots.scrollSnaps}
            selectedIndex={carousel.dots.selectedIndex}
            onClickDot={carousel.dots.onClickDot}
            fallbackCount={5}
            sx={{ color: 'primary.main' }}
          />
        )}
      </Box>
    </Box>
  );
}
