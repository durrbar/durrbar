import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import InputBase from '@mui/material/InputBase';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { varAlpha, bgGradient } from 'src/theme/styles';

// ----------------------------------------------------------------------

export function CareerNewsletter() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        ...bgGradient({
          color: `0deg, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.88)}, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.88)}`,
          imgUrl: '/assets/images/career/career_newsletter.jpg',
        }),
        py: 15,
      }}
    >
      <Container>
        <Stack spacing={3} alignItems="center" sx={{ color: 'common.white', textAlign: 'center' }}>
          <Typography variant="h2">Get The Right Job For You</Typography>

          <Typography>
            Subscribe to get updated on latest and relevant career opportunities
          </Typography>

          <InputBase
            placeholder="Enter your email"
            endAdornment={
              <InputAdornment position="end">
                <Button
                  size="large"
                  color="primary"
                  variant="contained"
                  sx={{
                    height: 54,
                    borderTopLeftRadius: 0,
                    borderBottomLeftRadius: 0,
                  }}
                >
                  Subscribe
                </Button>
              </InputAdornment>
            }
            sx={{
              pl: 1.5,
              width: 1,
              height: 54,
              maxWidth: 560,
              borderRadius: 1,
              bgcolor: 'common.white',
            }}
          />
        </Stack>
      </Container>
    </Box>
  );
}
