import type { Dayjs } from 'dayjs';
import type { Theme, SxProps } from '@mui/material/styles';
import type { TextFieldProps } from '@mui/material/TextField';

import InputBase from '@mui/material/InputBase';
import InputAdornment from '@mui/material/InputAdornment';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type CustomInputProps = TextFieldProps & {
  ownerState?: any;
};

type Props = {
  departureDay: Dayjs | null;
  onChangeDepartureDay: (newValue: Dayjs | null) => void;
  sx?: SxProps<Theme>;
};

// ----------------------------------------------------------------------

export function FilterTime({ departureDay, onChangeDepartureDay, sx }: Props) {
  return (
    <MobileDatePicker
      value={departureDay}
      onChange={onChangeDepartureDay}
      slots={{
        textField: ({
          inputProps,
          InputProps,
          inputRef,
          error,
          ...inputOther
        }: CustomInputProps) => (
          <InputBase
            fullWidth
            {...InputProps}
            ref={InputProps?.ref}
            inputRef={inputRef}
            inputProps={{
              ...inputProps,
              ...(inputOther as any),
              placeholder: 'Departure day',
            }}
            startAdornment={
              <InputAdornment position="start">
                <Iconify width={24} icon="carbon:calendar" sx={{ color: 'text.disabled', mr: 1 }} />
              </InputAdornment>
            }
            sx={{
              height: 44,
              typography: 'subtitle1',
              color: 'inherit',
              ...sx,
            }}
          />
        ),
      }}
      {...sx}
    />
  );
}
