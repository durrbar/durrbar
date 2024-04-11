import { Stack, Fab } from '@mui/material';
import { useSettingsContext } from 'src/components/settings';
import Iconify from 'src/components/iconify/iconify';
import { varHover } from 'src/components/animate';
import { m } from 'framer-motion';

export default function ThemeMode() {
  const settings = useSettingsContext();

  const value = settings.themeMode;

  const modes = [
    { option: 'light', icon: 'line-md:sun-rising-filled-loop' },
    { option: 'system', icon: 'iconoir:pc-check' },
    { option: 'dark', icon: 'line-md:moon-loop' },
  ];

  const onChange = (newValue: string) => settings.onUpdate('themeMode', newValue);

  return (
    <>
      <Stack direction="row" spacing={1}>
        {modes.map((mode) => {
          const selected = value === mode.option;

          return (
            <Fab
              key={mode.option}
              color="inherit"
              component={m.button}
              whileTap="tap"
              whileHover="hover"
              variants={varHover()}
              variant={selected ? 'circular' : 'outlined'}
              onClick={() => onChange(mode.option)}
              size="smallest"
            >
              <Iconify icon={mode.icon} />
            </Fab>
          );
        })}
      </Stack>
    </>
  );
}
