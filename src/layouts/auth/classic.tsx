// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
// hooks
import { useResponsive } from 'src/hooks/use-responsive';
// theme
import { bgGradient } from 'src/theme/css';
// components
import Logo from 'src/components/logo';
import { Grid } from '@mui/material';
import { assetsUrl } from 'src/config-global';

// ----------------------------------------------------------------------

type Props = {
  title?: string;
  image?: string;
  children: React.ReactNode;
};

export default function AuthClassicLayout({ children, image, title }: Props) {
  const theme = useTheme();

  const upMd = useResponsive('up', 'md');

  const renderLogo = (
    <Logo
      sx={{
        zIndex: 9,
        position: 'absolute',
        m: { xs: 2, md: 5 },
      }}
    />
  );

  const renderContent = (
    <Stack
      sx={{
        width: 1,
        mx: 'auto',
        maxWidth: 480,
        px: { xs: 2, md: 8 },
        py: { xs: 15, md: 'auto' },
      }}
    >
      {children}
    </Stack>
  );

  const renderSection = (
    <Stack
      flexGrow={1}
      alignItems="center"
      justifyContent="center"
      spacing={10}
      sx={{
        ...bgGradient({
          color: alpha(
            theme.palette.background.default,
            theme.palette.mode === 'light' ? 0.88 : 0.94
          ),
          imgUrl: `${assetsUrl}/assets/background/overlay_2.jpg`,
        }),
      }}
    >
      <Stack
        sx={{
          ...bgGradient({
            color: alpha(theme.palette.grey[900], 0.5),
            imgUrl: image || `${assetsUrl}/assets/illustrations/auth/webpage-login-browser.png`,
          }),
          height: '100%',
          width: '100%',
          mx: 6,
        }}
      >
        <Grid container alignItems="center" justifyContent="center" sx={{ height: 1 }}>
          <Typography
            color={
              theme.palette.mode === 'light'
                ? theme.palette.common.black
                : theme.palette.common.white
            }
            variant="h3"
            sx={{ maxWidth: 480, textAlign: 'center' }}
          >
            {title || 'Hi, Welcome back'}
          </Typography>
        </Grid>
      </Stack>
    </Stack>
  );

  return (
    <Stack
      component="main"
      direction="row"
      sx={{
        minHeight: '100vh',
      }}
    >
      {renderLogo}

      {upMd && renderSection}

      {renderContent}
    </Stack>
  );
}
