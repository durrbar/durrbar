// sections
import { Box, Card, CardHeader, Typography } from '@mui/material';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Docs',
};

export default function FaqsPage() {
  return (
    <Box gap={3} display="grid" gridTemplateColumns="repeat(2, 1fr)">
    {[...Array(8)].map((_, index) => (
      <Card key={index}>
        <CardHeader title={`Card ${index + 1}`} subheader="Proin viverra ligula" />

        <Typography variant="body2" sx={{ px: 3, py: 2, color: 'text.secondary' }}>
          Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. In enim justo,
          rhoncus ut, imperdiet a, venenatis vitae, justo. Vestibulum fringilla pede sit amet
          augue.
        </Typography>
      </Card>
    ))}
  </Box>
  );
}
