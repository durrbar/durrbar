import type { Theme, SxProps } from '@mui/material/styles';
import type { NavMainProps } from 'src/layouts/main/nav/types';

import Stack from '@mui/material/Stack';

import { NavUl } from 'src/components/nav-section';

import NavList from './nav-list';

// ----------------------------------------------------------------------

export type MainLayoutProps = {
  sx?: SxProps<Theme>;
  data: NavMainProps['data'];
};

export function NavDesktopFull({ data, sx }: MainLayoutProps) {
  return (
    <Stack component="nav" sx={{ height: 1, ...sx }}>
      <NavUl
        sx={{
          gap: 5,
          height: 1,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        {data.map((list) => (
          <NavList key={list.title} data={list} />
        ))}
      </NavUl>
    </Stack>
  );
}
