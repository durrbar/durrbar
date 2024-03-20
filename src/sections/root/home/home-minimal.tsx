import { m } from 'framer-motion';
import Image from 'next/image';
// @mui
import { alpha, styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import { assetsUrl } from 'src/config-global';

// ----------------------------------------------------------------------

const CARDS = [
  {
    icon: `${assetsUrl}/assets/3d/ecommerce/account.png`,
    title: 'Account',
    description: `Create a personal account to get Durrbar's services by using web or mobile app.`,
  },
  {
    icon: `${assetsUrl}/assets/3d/ecommerce/shopping_list.png`,
    title: 'Order',
    description: `Select your needs from Durrbar's services and make order by using your personal account.`,
  },
  {
    icon: `${assetsUrl}/assets/3d/ecommerce/fast_delivery.png`,
    title: 'Delivery',
    description: `Durrbar's representative will be at your door as soon as possible to provide services you order.`,
  },
];

const ShadowedImage = styled(Image)(({ theme }) => ({
  filter: `drop-shadow(0px 0px 12px ${alpha(theme.palette.primary.main, 0.73)})`,
}));

// ----------------------------------------------------------------------

export default function HomeMinimal() {
  return (
    <Container
      component={MotionViewport}
      sx={{
        py: { xs: 10, md: 15 },
      }}
    >
      <Stack
        spacing={3}
        sx={{
          textAlign: 'center',
          mb: { xs: 5, md: 10 },
        }}
      >
        <m.div variants={varFade().inUp}>
          <Typography component="div" variant="overline" sx={{ color: 'text.disabled' }}>
            Durrbar
          </Typography>
        </m.div>

        <m.div variants={varFade().inDown}>
          <Typography variant="h2">
            How Durrbar <br /> helps you?
          </Typography>
        </m.div>
      </Stack>

      <Box
        gap={{ xs: 3, lg: 10 }}
        display="grid"
        alignItems="center"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          md: 'repeat(3, 1fr)',
        }}
      >
        {CARDS.map((card, index) => (
          <m.div variants={varFade().inUp} key={card.title}>
            <Card
              sx={{
                textAlign: 'center',
                boxShadow: { md: 'none' },
                bgcolor: 'background.default',
                p: (theme) => theme.spacing(10, 5),
                ...(index === 1 && {
                  boxShadow: (theme) => ({
                    md: `-40px 40px 80px ${
                      theme.palette.mode === 'light'
                        ? alpha(theme.palette.grey[500], 0.16)
                        : alpha(theme.palette.common.black, 0.4)
                    }`,
                  }),
                }),
              }}
            >
              <ShadowedImage
                src={card.icon}
                alt={card.title}
                width={'100'}
                height={'100'}
                quality={'100'}
              />

              <Typography variant="h5" sx={{ mt: 8, mb: 2 }}>
                {card.title}
              </Typography>

              <Typography sx={{ color: 'text.secondary' }}>{card.description}</Typography>
            </Card>
          </m.div>
        ))}
      </Box>
    </Container>
  );
}
