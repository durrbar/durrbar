'use client';

import type { ITourProps } from 'src/types/zone/tour';

import { useEffect } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths-old';

import { useBoolean } from 'src/hooks/use-boolean';

import { _socials } from 'src/_mock/zone';

import { Iconify } from 'src/components/iconify';
import { SplashScreen } from 'src/components/loading-screen';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { TravelNewsletter } from '../travel-newsletter';
import { ReviewTravel } from '../../review/travel/review-travel';
import { TravelTourListSimilar } from '../list/travel-tour-list-similar';
import { TravelTourDetailsHeader } from '../details/travel-tour-details-header';
import { TravelTourDetailsSummary } from '../details/travel-tour-details-summary';
import { TravelTourDetailsGallery } from '../details/travel-tour-details-gallery';
import { TravelTourDetailsReserveForm } from '../details/travel-tour-details-reserve-form';

// ----------------------------------------------------------------------

type Props = {
  tour: ITourProps;
  similarTours: ITourProps[];
};

export function TravelTourView({ similarTours, tour }: Props) {
  const loading = useBoolean(true);

  useEffect(() => {
    const fakeLoading = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      loading.onFalse();
    };
    fakeLoading();
  }, [loading]);

  if (loading.value) {
    return <SplashScreen />;
  }

  return (
    <>
      <Container sx={{ overflow: 'hidden' }}>
        <CustomBreadcrumbs
          links={[
            { name: 'Home', href: '/' },
            { name: 'Tours', href: paths.travel.tour.root },
            { name: tour.slug },
          ]}
          sx={{ mt: 3, mb: 5 }}
        />

        <TravelTourDetailsGallery images={tour.gallery} />

        <Grid container columnSpacing={8} rowSpacing={5} direction="row-reverse">
          <Grid xs={12} md={5} lg={4}>
            <TravelTourDetailsReserveForm tour={tour} />
          </Grid>

          <Grid xs={12} md={7} lg={8}>
            <TravelTourDetailsHeader tour={tour} />

            <Divider sx={{ borderStyle: 'dashed', my: 5 }} />

            <TravelTourDetailsSummary tour={tour} />

            <Stack direction="row" flexWrap="wrap" sx={{ mt: 5 }}>
              <Typography variant="subtitle2" sx={{ mt: 0.75, mr: 1.5 }}>
                Share:
              </Typography>

              <Stack direction="row" alignItems="center" flexWrap="wrap">
                {_socials.map((social) => (
                  <Button
                    key={social.value}
                    size="small"
                    variant="outlined"
                    startIcon={<Iconify icon={social.icon} />}
                    sx={{
                      m: 0.5,
                      flexShrink: 0,
                      color: social.color,
                      borderColor: social.color,
                      '&:hover': {
                        borderColor: social.color,
                        bgcolor: alpha(social.color, 0.08),
                      },
                    }}
                  >
                    {social.label}
                  </Button>
                ))}
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <Divider sx={{ my: 10 }} />

      <ReviewTravel />

      <TravelTourListSimilar tours={similarTours} />

      <TravelNewsletter />
    </>
  );
}
