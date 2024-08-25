import type { BoxProps } from '@mui/material/Box';
import type { IProductCategory } from 'src/types/product';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

type Props = BoxProps & { categories: IProductCategory[] };

export function EcommerceLandingCategories({ categories, sx, ...other }: Props) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 5, md: 8 },
        ...sx,
      }}
      {...other}
    >
      <Container>
        <Typography
          variant="h3"
          sx={{
            mb: { xs: 5, md: 8 },
            textAlign: { xs: 'center', md: 'unset' },
          }}
        >
          Categories
        </Typography>

        <Box
          gap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(2, 1fr)',
            sm: 'repeat(4, 1fr)',
            md: 'repeat(6, 1fr)',
          }}
        >
          {categories.map((category) => (
            <Paper
              key={category.label}
              variant="outlined"
              sx={{
                px: 1,
                py: 3,
                minWidth: 0,
                borderRadius: 2,
                display: 'flex',
                cursor: 'pointer',
                alignItems: 'center',
                bgcolor: 'transparent',
                flexDirection: 'column',
                justifyContent: 'center',
                '&:hover': {
                  bgcolor: 'action.hover',
                },
              }}
            >
              <Box sx={{ mb: 2, p: 1.5, borderRadius: '50%', bgcolor: 'background.neutral' }}>
                <Box
                  component="img"
                  loading="lazy"
                  alt={category.label}
                  src={category.icon}
                  sx={{ width: 40, height: 40 }}
                />
              </Box>

              <Typography variant="subtitle2" noWrap sx={{ width: 1, textAlign: 'center' }}>
                {category.label}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
