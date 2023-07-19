// @mui
import { alpha } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
//
import { Button } from '@mui/material';
import Iconify from 'src/components/iconify/iconify';

// ----------------------------------------------------------------------

type Props = {
  icons: string[];
  options: string[];
  value: string;
  onChange: (newValue: string) => void;
};

export default function ModeBaseOptions({ icons, options, value, onChange }: Props) {
  return (
    <Stack direction="row" >
      {options.map((option, index) => {
        const selected = value === option;

        return (
          <Button
            key={option}
            onClick={() => onChange(option)}
            sx={{
              width: 1,
              height: 35,
              borderRadius: 1,
              border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.08)}`,
              ...(selected && {
                bgcolor: (theme) => `${alpha(theme.palette.warning.light, 0.4)}`,
                boxShadow: (theme) =>
                  `-24px 8px 24px -4px ${alpha(
                    theme.palette.mode === 'light'
                      ? theme.palette.grey[500]
                      : theme.palette.common.black,
                    0.08
                  )}`,
              }),
              '& .svg-color': {
                background: (theme) =>
                  `linear-gradient(135deg, ${theme.palette.grey[500]} 0%, ${theme.palette.grey[600]} 100%)`,
                ...(selected && {
                  background: (theme) =>
                    `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
                }),
              },
            }}
          >
            <Iconify sx={{ height: 30 }} icon={index === 0 ? icons[0] : index === 1 ? icons[1] : icons[2]} />
          </Button>
        );
      })}
    </Stack>
  );
}
