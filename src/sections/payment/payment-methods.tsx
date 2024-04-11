'use client';

import { useState, useCallback } from 'react';
// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Radio from '@mui/material/Radio';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel, { formControlLabelClasses } from '@mui/material/FormControlLabel';
// hooks
import { useBoolean } from 'src/hooks/use-boolean';
// components
import Iconify from 'src/components/iconify';
//
import PaymentNewCardDialog from './payment-new-card-dialog';

// ----------------------------------------------------------------------

const PAYMENT_OPTIONS = [
  {
    value: 'paypal',
    label: 'Paypal',
  },
  {
    value: 'credit',
    label: 'Credit / Debit Card',
  },
];

const CARD_OPTIONS = [
  {
    value: 'visa1',
    label: '**** **** **** 1212 - Jimmy Holland',
  },
  {
    value: 'visa2',
    label: '**** **** **** 2424 - Shawn Stokes',
  },
  {
    value: 'mastercard',
    label: '**** **** **** 4545 - Cole Armstrong',
  },
];

// ----------------------------------------------------------------------

export default function PaymentMethods() {
  const newCard = useBoolean();

  const [method, setMethod] = useState('paypal');

  const handleChangeMethod = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setMethod((event.target as HTMLInputElement).value);
  }, []);

  return (
    <>
      <Stack spacing={5}>
        <Typography variant="h6">Payment Method</Typography>

        <RadioGroup value={method} onChange={handleChangeMethod}>
          <Stack spacing={3}>
            {PAYMENT_OPTIONS.map((option) => (
              <OptionItem
                key={option.label}
                option={option}
                selected={method === option.value}
                isCredit={option.value === 'credit' && method === 'credit'}
                onOpen={newCard.onTrue}
              />
            ))}
          </Stack>
        </RadioGroup>
      </Stack>

      <PaymentNewCardDialog open={newCard.value} onClose={newCard.onFalse} />
    </>
  );
}

// ----------------------------------------------------------------------

type OptionItemProps = {
  option: {
    value: string;
    label: string;
  };
  selected: boolean;
  isCredit: boolean;
  onOpen: VoidFunction;
};

function OptionItem({ option, selected, isCredit, onOpen }: OptionItemProps) {
  const { value, label } = option;

  const renderLabel = (
    <Stack direction="row" alignItems="center">
      <Box component="span" sx={{ typography: 'subtitle1', flexGrow: 1 }}>
        {label}
      </Box>

      <Stack spacing={1} direction="row" alignItems="center">
        {value === 'credit' && (
          <>
            <Iconify icon="logos:mastercard" width={24} />,
            <Iconify icon="logos:visa" width={24} />
          </>
        )}
        {value === 'paypal' && <Iconify icon="logos:paypal" width={24} />}
        {value === 'cash' && <Iconify icon="solar:wad-of-money-bold" width={24} />}
      </Stack>
    </Stack>
  );

  return (
    <Box
      sx={{
        borderRadius: 1,
        border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
        ...(selected && {
          boxShadow: (theme) => `0 0 0 2px ${theme.palette.text.primary}`,
        }),
      }}
    >
      <FormControlLabel
        value={value}
        control={
          <Radio
            disableRipple
            checkedIcon={<Iconify icon="eva:checkmark-circle-2-fill" />}
            sx={{ mx: 1 }}
          />
        }
        label={renderLabel}
        sx={{
          m: 0,
          py: 2,
          pr: 2.5,
          width: 1,
          [`& .${formControlLabelClasses.label}`]: {
            width: 1,
          },
        }}
      />

      {isCredit && (
        <Stack
          alignItems="flex-end"
          sx={{
            px: 3,
            width: 1,
          }}
        >
          <TextField
            select
            fullWidth
            label="Card"
            SelectProps={{
              native: true,
            }}
          >
            {CARD_OPTIONS.map((card) => (
              <option key={card.value} value={card.value}>
                {card.label}
              </option>
            ))}
          </TextField>

          <Button
            size="small"
            color="inherit"
            startIcon={<Iconify icon="carbon:add" />}
            onClick={onOpen}
            sx={{ my: 3 }}
          >
            Add new card
          </Button>
        </Stack>
      )}
    </Box>
  );
}
