import type { PaperProps } from '@mui/material/Paper';
import type { ICheckoutDeliveryOption } from 'src/types/checkout';

import { Controller, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import Radio from '@mui/material/Radio';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel, { formControlLabelClasses } from '@mui/material/FormControlLabel';

import { varAlpha } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = {
  options: ICheckoutDeliveryOption[];
  onApplyShipping: (shipping: number) => void;
};

export default function EcommerceCheckoutShippingMethod({ options, onApplyShipping }: Props) {
  const { control } = useFormContext();

  return (
    <Controller
      name="shippingCharge"
      control={control}
      render={({ field }) => (
        <RadioGroup {...field}>
          <Box
            rowGap={2.5}
            columnGap={2}
            display="grid"
            gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
          >
            {options.map((option) => (
              <OptionItem
                key={option.value}
                option={option}
                selected={field.value === option.value}
                onClick={() => {
                  field.onChange(option.value);
                  onApplyShipping(option.value);
                }}
              />
            ))}
          </Box>
        </RadioGroup>
      )}
    />
  );
}

// ----------------------------------------------------------------------

type OptionItemProps = PaperProps & {
  option: ICheckoutDeliveryOption;
  selected: boolean;
};

function OptionItem({ option, selected, ...other }: OptionItemProps) {
  const { value, label, description } = option;

  const renderLabel = (
    <Stack
      component={Paper}
      flexGrow={1}
      spacing={0.5}
      sx={{ width: 1, bgcolor: 'inherit' }}
      {...other}
    >
      <Stack direction="row" alignItems="center">
        <Iconify
          icon={
            (label === 'Standard' && 'carbon:delivery') ||
            (label === 'Express' && 'carbon:rocket') ||
            'carbon:bicycle'
          }
          width={24}
        />

        <Box component="span" sx={{ typography: 'subtitle1', flexGrow: 1, ml: 1 }}>
          {label}
        </Box>

        <Box component="span" sx={{ typography: 'h6' }}>
          {`$${value}`}
        </Box>
      </Stack>

      <Box component="span" sx={{ typography: 'body2', color: 'text.secondary' }}>
        {description}
      </Box>
    </Stack>
  );

  return (
    <FormControlLabel
      value={value}
      control={
        <Radio
          disableRipple
          checked={selected}
          checkedIcon={<Iconify icon="eva:checkmark-circle-2-fill" />}
          sx={{ mx: 1 }}
        />
      }
      label={renderLabel}
      sx={{
        m: 0,
        py: 3,
        pr: 2,
        borderRadius: 1,
        border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.24)}`,
        ...(selected && {
          boxShadow: (theme) => `0 0 0 2px ${theme.vars.palette.text.primary}`,
        }),
        [`& .${formControlLabelClasses.label}`]: {
          width: 1,
        },
      }}
    />
  );
}
