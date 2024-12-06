import Image from 'next/image';

import { Box } from '@mui/material';

import { stylesMode } from 'src/theme/styles';

interface DiagramProps {
  name: string;
  alt: string;
  height: number;
  width: number;
  children: string;
  captionPosition: 'top' | 'bottom' | null;
}

function Caption({ text }: { text: string }) {
  return (
    <Box
      sx={{
        width: '100%', // w-full
        display: 'table', // table
      }}
    >
      <Box
        component="figcaption"
        sx={{
          padding: { xs: '0.25rem', sm: '0.5rem' }, // p-1 and sm:p-2
          marginTop: { xs: '0', sm: '0' }, // mt-0 and sm:mt-0
          color: 'rgba(128, 128, 128, 0.4)', // text-gray-40 (approximated)
          fontSize: { xs: '1rem', lg: '1.125rem' }, // text-base and lg:text-lg
          textAlign: 'center', // text-center
          lineHeight: '1.25', // leading-tight
          captionSide: 'bottom' // table-caption
        }}
      >
        {text}
      </Box>
    </Box>
  );
}

export default function Diagram({
  name,
  alt,
  height,
  width,
  children,
  captionPosition,
}: DiagramProps) {
  return (
    <Box
      component="figure"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      padding={{ xs: 0, sm: 2 }}
      marginTop={{ xs: 10, sm: 0 }}
    >
      {captionPosition === 'top' && <Caption text={children} />}
      <Box sx={{ display: 'none', [stylesMode.dark]: { display: 'block' } }}>
        <Image
          src={`/assets/images/docs/diagrams/${name}.dark.png`}
          alt={alt}
          height={height}
          width={width}
        />
      </Box>
      <Box sx={{ display: 'none', [stylesMode.light]: { display: 'block' }, }}>
        <Image
          src={`/assets/images/docs/diagrams/${name}.png`}
          alt={alt}
          height={height}
          width={width}
        />
      </Box>
      {(!captionPosition || captionPosition === 'bottom') && (
        <Caption text={children} />
      )}
    </Box>
  );
}
