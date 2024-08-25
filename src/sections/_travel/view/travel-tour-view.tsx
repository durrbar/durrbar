'use client';

import type { ITourItem } from 'src/types/tour';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import { paths } from 'src/routes/paths';

import { _socials } from 'src/_mock';
import { CONFIG } from 'src/config-global';

import { SvgColor } from 'src/components/svg-color';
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
  tour: ITourItem;
  similarTours: ITourItem[];
};

export function TravelTourView({ similarTours, tour }: Props) {

  const renderSocials = (
    <Box gap={1.5} display="flex" sx={{ mt: 5 }}>
      <Box component="span" sx={{ lineHeight: '30px', typography: 'subtitle2' }}>
        Share:
      </Box>
      <Box gap={1} display="flex" alignItems="center" flexWrap="wrap">
        {_socials.map((social) => (
          <Button
            key={social.value}
            size="small"
            variant="outlined"
            startIcon={
              (social.value === 'twitter' && (
                <SvgColor
                  width={20}
                  src={`${CONFIG.site.assetURL}/assets/icons/socials/ic-${social.value}.svg`}
                />
              )) || (
                <Box
                  component="img"
                  loading="lazy"
                  alt={social.name}
                  src={`${CONFIG.site.assetURL}/assets/icons/socials/ic-${social.value}.svg`}
                  sx={{ width: 20, height: 20 }}
                />
              )
            }
          >
            {social.name}
          </Button>
        ))}
      </Box>
    </Box>
  );

  return (
    <>
      <Container sx={{ overflow: 'hidden' }}>
        <CustomBreadcrumbs
          links={[
            { name: 'Home', href: '/' },
            { name: 'Tours', href: paths.travel.tours.root },
            { name: tour.slug },
          ]}
          sx={{ mt: 3, mb: 5 }}
        />

        <TravelTourDetailsGallery images={tour.gallery} />

        <Grid container columnSpacing={8} rowSpacing={5} direction="row-reverse">
          <Grid xs={12} md={5} lg={4}>
            <TravelTourDetailsReserveForm
              price={tour?.price || 0}
              priceSale={tour?.priceSale || 0}
            />
          </Grid>

          <Grid xs={12} md={7} lg={8}>
            <TravelTourDetailsHeader
              slug={tour?.slug || ''}
              tourGuide={tour?.tourGuides[0]}
              favorited={tour?.favorited || false}
              ratingNumber={tour?.ratingNumber || 0}
              totalReviews={tour?.totalReviews || 0}
            />

            <Divider sx={{ borderStyle: 'dashed', my: 5 }} />

            <TravelTourDetailsSummary
              tourGuide={tour?.tourGuides[0]}
              program={tour?.program || []}
              location={tour?.location || ''}
              duration={tour?.duration || ''}
              services={tour?.services || []}
              languages={tour?.languages || []}
              highlights={tour?.highlights || []}
              description={tour?.description || ''}
              available={tour?.available || { startDate: '', endDate: '' }}
            />

            {renderSocials}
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
