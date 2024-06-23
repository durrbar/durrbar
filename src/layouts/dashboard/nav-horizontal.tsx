import { memo } from 'react';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
// @mui
import { useTheme } from '@mui/material/styles';

// theme
import { bgBlur } from 'src/theme/css';

// components
import { NavSectionHorizontal } from 'src/components/nav-section';

// auth
import { useAuthContext } from 'src/auth/hooks';

//
import { HEADER } from '../config-layout';
import { HeaderShadow } from '../_common';
import { useNavData } from '../../constants/navigation/dashboard-config-navigation';

// ----------------------------------------------------------------------

function NavHorizontal() {
  const theme = useTheme();

  const { user } = useAuthContext();

  const navData = useNavData();

  return (
    <AppBar
      component="nav"
      sx={{
        top: HEADER.H_DESKTOP_OFFSET,
      }}
    >
      <Toolbar
        sx={{
          ...bgBlur({
            color: theme.palette.background.default,
          }),
        }}
      >
        <NavSectionHorizontal
          data={navData}
          config={{
            currentRole: user?.role || 'admin',
          }}
        />
      </Toolbar>

      <HeaderShadow />
    </AppBar>
  );
}

export default memo(NavHorizontal);
