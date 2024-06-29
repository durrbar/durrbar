import type { Theme, SxProps } from '@mui/material/styles';
import type { NavMainProps } from 'src/layouts/main/nav/types';

import Stack from '@mui/material/Stack';

import NavList from './nav-list';

// ----------------------------------------------------------------------

export type MainLayoutProps = {
  sx?: SxProps<Theme>;
  data: NavMainProps['data'];
};

export function NavDesktopFull({ data, sx }: MainLayoutProps) {
  return (
    <Stack
      component="nav"
      direction="row"
      spacing={5}
      sx={{
        height: 1,
        ...sx,
      }}
    >
      {data.map((link) => (
        <NavList key={link.title} item={link} />
      ))}
    </Stack>
  );
}
