'use client';

import type { ICourseProps } from 'src/types/course';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import { useResponsive } from 'src/hooks/use-responsive';

import { CONFIG } from 'src/config-global';
import { _mock, _socials } from 'src/_mock';

import { SvgColor } from 'src/components/svg-color';

import { Advertisement } from '../../advertisement';
import { ElearningCourseListSimilar } from '../list';
import { ElearningNewsletter } from '../elearning-newsletter';
import { ReviewElearning } from '../../review/elearning/review-elearning';
import {
  ElearningCourseDetailsInfo,
  ElearningCourseDetailsHero,
  ElearningCourseDetailsSummary,
  ElearningCourseDetailsTeachersInfo,
} from '../details';

// ----------------------------------------------------------------------

type Props = {
  course: ICourseProps;
  courseSimilar: ICourseProps[];
};

export default function ElearningCourseView({ course, courseSimilar }: Props) {
  const mdUp = useResponsive('up', 'md');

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
      <ElearningCourseDetailsHero
        slug={course?.slug || ''}
        level={course?.level || ''}
        teachers={course?.teachers || []}
        category={course?.category || ''}
        coverUrl={course?.coverUrl || ''}
        languages={course?.languages || []}
        isBestSeller={course?.isBestSeller || false}
        totalHours={course?.totalHours || 0}
        description={course?.description || ''}
        ratingNumber={course?.ratingNumber || 0}
        totalReviews={course?.totalReviews || 0}
        totalQuizzes={course?.totalQuizzes || 0}
        totalLessons={course?.lessons.length || 0}
        totalStudents={course?.totalStudents || 0}
      />

      <Container sx={{ py: { xs: 5, md: 10 } }}>
        <Grid container disableEqualOverflow spacing={{ xs: 5, md: 8 }}>
          <Grid xs={12} md={7} lg={8}>
            <ElearningCourseDetailsSummary
              lessons={course?.lessons || []}
              learnList={course?.learnList || []}
              skills={course?.skills || []}
            />

            {renderSocials}

            <Divider sx={{ my: 5 }} />

            <ElearningCourseDetailsTeachersInfo teachers={course?.teachers || []} />
          </Grid>

          <Grid xs={12} md={5} lg={4}>
            <Stack spacing={5}>
              <ElearningCourseDetailsInfo
                price={course?.price || 0}
                priceSale={course?.priceSale || 0}
                resources={course?.resources || 0}
                totalLessons={course?.lessons.length || 0}
              />

              <Advertisement
                title="Advertisement"
                description="Duis leo. Donec orci lectus, aliquam ut, faucibus non"
                imageUrl={_mock.image.course(9)}
                action={
                  <Button variant="contained" color="primary">
                    Go now
                  </Button>
                }
              />
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {mdUp && <Divider />}

      <ReviewElearning />

      <ElearningCourseListSimilar courses={courseSimilar} />

      <ElearningNewsletter />
    </>
  );
}
