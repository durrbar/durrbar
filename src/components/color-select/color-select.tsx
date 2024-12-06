import type { TextFieldProps } from '@mui/material/TextField';
import type {
  AutocompleteProps,
  AutocompleteRenderInputParams,
  AutocompleteRenderGetTagProps,
} from '@mui/material/Autocomplete';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';

import { colors } from 'src/assets/data';

import { getColor, displayValueByColorCode } from './utils';

// ----------------------------------------------------------------------

type Value = string;

export type AutocompleteBaseProps = Omit<
  AutocompleteProps<any, boolean, boolean, boolean>,
  'options' | 'renderOption' | 'renderInput' | 'renderTags' | 'getOptionLabel'
>;

export type ColorSelectProps = AutocompleteBaseProps & {
  label?: string;
  error?: boolean;
  placeholder?: string;
  hiddenLabel?: boolean;
  getValue?: 'label' | 'code';
  helperText?: React.ReactNode;
  variant?: TextFieldProps['variant'];
};

export function ColorSelect({
  id,
  label,
  error,
  variant,
  multiple,
  helperText,
  hiddenLabel,
  placeholder,
  getValue = 'label',
  ...other
}: ColorSelectProps) {
  const options = colors.map((color) => (getValue === 'label' ? color.label : color.code));

  const renderOption = (props: React.HTMLAttributes<HTMLLIElement>, option: Value) => {
    const color = getColor(option);

    if (!color.label) {
      return null;
    }

    return (
      <li {...props} key={color.label}>
        <Box
          sx={{
            mr: 1,
            width: 22,
            height: 22,
            bgcolor: color.code,
            borderRadius: '50%',
          }}
        />
        {color.label} ({color.code})
      </li>
    );
  };

  const renderInput = (params: AutocompleteRenderInputParams) => {
    const color = getColor(params.inputProps.value as Value);

    const baseField = {
      ...params,
      label,
      variant,
      placeholder,
      helperText,
      hiddenLabel,
      error: !!error,
      inputProps: {
        ...params.inputProps,
        autoComplete: 'new-password',
      },
    };

    if (multiple) {
      return <TextField {...baseField} />;
    }

    return (
      <TextField
        {...baseField}
        InputProps={{
          ...params.InputProps,
          startAdornment: (
            <InputAdornment position="start" sx={{ ...(!color.code && { display: 'none' }) }}>
              <Box
                sx={{
                  mr: 1,
                  width: 22,
                  height: 22,
                  bgcolor: color.code,
                  borderRadius: '50%',
                }}
              />
            </InputAdornment>
          ),
        }}
      />
    );
  };

  const renderTags = (selected: Value[], getTagProps: AutocompleteRenderGetTagProps) =>
    selected.map((option, index) => {
      const color = getColor(option);

      return (
        <Chip
          {...getTagProps({ index })}
          key={color.label}
          label={color.label}
          size="small"
          variant="soft"
          icon={
            <Box
              sx={{
                mr: 1,
                width: 16,
                height: 16,
                bgcolor: color.code,
                borderRadius: '50%',
              }}
            />
          }
        />
      );
    });

  const getOptionLabel = (option: Value) =>
    getValue === 'label' ? option : displayValueByColorCode(option);

  return (
    <Autocomplete
      id={`color-select-${id}`}
      multiple={multiple}
      options={options}
      autoHighlight={!multiple}
      disableCloseOnSelect={multiple}
      renderOption={renderOption}
      renderInput={renderInput}
      renderTags={multiple ? renderTags : undefined}
      getOptionLabel={getOptionLabel}
      {...other}
    />
  );
}
