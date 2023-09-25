/* eslint-disable react/display-name */
import { forwardRef, useCallback } from 'react';
// @mui
import Radio from '@mui/material/Radio';
import { alpha } from '@mui/material/styles';
import RadioGroup from '@mui/material/RadioGroup';
import Stack, { StackProps } from '@mui/material/Stack';
import FormControlLabel from '@mui/material/FormControlLabel';
import ButtonBase from '@mui/material/ButtonBase';
//
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

interface OptionsPickerProps extends StackProps {
    multi?: boolean;
    options: string[];
    selected: string | string[];
    limit?: 'auto' | number;
    onSelectOption: (option: string | string[]) => void;
  }

const OptionPicker2 = forwardRef<HTMLDivElement, OptionsPickerProps>(
  ({ options, selected, onSelectOption, limit = 'auto', sx, ...other }, ref) => {
    const singleSelect = typeof selected === 'string';

    const handleSelect = useCallback(
      (option: string) => {
        if (singleSelect) {
          if (option !== selected) {
            onSelectOption(option);
          }
        } else {
          const newSelected = selected.includes(option)
            ? selected.filter((value) => value !== option)
            : [...selected, option];

            onSelectOption(newSelected);
        }
      },
      [onSelectOption, selected, singleSelect]
    );

    return (
      <Stack
        ref={ref}
        direction="row"
        display="inline-flex"
        sx={{
          flexWrap: 'wrap',
          ...(limit !== 'auto' && {
            // width: limit * 36,
            justifyContent: 'flex-end',
          }),
          ...sx,
        }}
        {...other}
      >
        {options.map((option) => {
          const hasSelected = singleSelect ? selected === option : selected.includes(option);

          return (
            <ButtonBase
              key={option}
              onClick={() => {
                handleSelect(option);
              }}
                sx={{
                    m: 1,
                    px: 1.5,
                    height: 44,
                    borderRadius: 1,
                    position: 'relative',
                    typography: 'subtitle2',
                    border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
                    ...(hasSelected && {
                      boxShadow: (theme) => `0 0 0 2px ${theme.palette.text.primary}`,
                    }),
                    ...sx,
                  }}
            >
              <Stack
                alignItems="center"
                justifyContent="center"
              >{option}
                {/* <Iconify
                  width={hasSelected ? 12 : 0}
                  icon="eva:checkmark-fill"
                  sx={{
                    // color: (theme) => theme.palette.getContrastText(option),
                    transition: (theme) =>
                      theme.transitions.create('all', {
                        duration: theme.transitions.duration.shortest,
                      }),
                  }}
                /> */}
              </Stack>
            </ButtonBase>
          );
        })}
      </Stack>
    );
  }
);

export default OptionPicker2;
