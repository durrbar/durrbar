'use client';

import { useMemo } from 'react';
import merge from 'lodash/merge';

import CssBaseline from '@mui/material/CssBaseline';
import {
  alpha,
  createTheme,
  ThemeOptions,
  ThemeProvider as MuiThemeProvider,
} from '@mui/material/styles';

import { useLocales } from 'src/locales';

import { useSettingsContext } from 'src/components/settings';

// system
import { palette } from './palette';
import { shadows } from './shadows';
import { typography } from './typography';
// options
import { customShadows } from './custom-shadows';
import { componentsOverrides } from './overrides';
import { createContrast } from './options/contrast';
import NextAppDirEmotionCacheProvider from './next-emotion-cache';
import { GlobalStyles, darkScrollbar, useMediaQuery } from '@mui/material';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function ThemeProvider({ children }: Props) {
  const { currentLang } = useLocales();

  const settings = useSettingsContext();

  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  function getMode() {
    if (settings.themeMode === 'system') {
      if (prefersDarkMode) {
        return 'dark';
      } else {
        return 'light';
      }
    } else {
      return settings.themeMode;
    }
  }

  const presets = {
    palette: {
      primary: {
        lighter: '#D1E9FC',
        light: '#76B0F1',
        main: '#2065D1',
        dark: '#103996',
        darker: '#061B64',
        contrastText: '#FFFFFF',
      },
    },
    customShadows: {
      primary: `0 8px 16px 0 ${alpha('#2065D1', 0.24)}`,
    },
  };

  const contrast = createContrast(settings.themeContrast, getMode());

  const memoizedValue = useMemo(
    () => ({
      palette: {
        ...palette(getMode()),
        ...presets.palette,
        ...contrast.palette,
      },
      customShadows: {
        ...customShadows(getMode()),
        ...presets.customShadows,
      },
      shadows: shadows(getMode()),
      shape: { borderRadius: 8 },
      typography,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [presets.palette, presets.customShadows, contrast.palette]
  );

  const theme = createTheme(memoizedValue as ThemeOptions);

  theme.components = merge(componentsOverrides(theme), contrast.components);

  const themeWithLocale = useMemo(
    () => createTheme(theme, currentLang.systemValue),
    [currentLang.systemValue, theme]
  );

  return (
    <NextAppDirEmotionCacheProvider options={{ key: 'css' }}>
      <MuiThemeProvider theme={themeWithLocale}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            ...darkScrollbar(
              theme.palette.mode === 'light'
                ? {
                    track: theme.palette.background.paper,
                    thumb: theme.palette.primary.main,
                    active: theme.palette.primary.dark,
                  }
                : {
                    track: theme.palette.background.paper,
                    thumb: theme.palette.primary.dark,
                    active: theme.palette.primary.main,
                  }
            ),
            scrollbarWidth: 'thin',
          }}
        />
        {children}
      </MuiThemeProvider>
    </NextAppDirEmotionCacheProvider>
  );
}
