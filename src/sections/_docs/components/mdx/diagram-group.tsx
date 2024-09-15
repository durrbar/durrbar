import { Box } from '@mui/material';

interface DiagramGroupProps {
  children: React.ReactNode;
}

export default function DiagramGroup({ children }: DiagramGroupProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' }, // Flex direction changes based on screen 
      }}
    >
      {children}
    </Box>
  );
}
