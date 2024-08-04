'use client';

import type { IAddressItem } from 'src/types/address';

import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import { Button, Divider, MenuItem, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { varAlpha } from 'src/theme/styles';
import { createAddress, updateAddress, deleteAddress, useGetAddresses } from 'src/actions/user/address';

import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

import { AddressEditForm } from 'src/sections/address';

import AccountAddressNewForm from '../address/account-address-new-form';
import AddressItem, { AddressEmpty, AddressSkeleton } from '../address/account-address-item';

// ----------------------------------------------------------------------

export default function AccountAddressView() {
  const { addresses, addressesEmpty, addressesLoading } = useGetAddresses();

  const [addressToEdit, setAddressToEdit] = useState<IAddressItem>();

  const popover = usePopover();

  const addressUpdateForm = useBoolean();

  const confirm = useBoolean();

  const handleAddNewAddress = useCallback(async (addressData: IAddressItem) => {
    await createAddress(addressData);
  }, []);

  const handleUpdateAddress = useCallback(async (addressData: IAddressItem) => {
    await updateAddress(addressData);
  }, []);

  const handleDeleteAddress = useCallback(async (id: string) => {
    await deleteAddress(id);
  }, []);

  const handleSelect = useCallback(
    (event: React.MouseEvent<HTMLElement>, newAddress: IAddressItem) => {
      popover.onOpen(event);
      setAddressToEdit(newAddress);
    },
    [popover]
  );

  return (
    <>
      <Stack spacing={5}>
        <Stack spacing={3}>
          <Typography variant="h5">Address</Typography>

          <Box
            gap={3}
            display="grid"
            gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
          >
            {addressesLoading ? (
              [...Array(4)].map((_, index) => (
                <AddressSkeleton
                  key={index}
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    bgcolor: 'inherit',
                    border: (theme) => `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
                  }}
                />
              ))
            ) : addressesEmpty ? (
              <AddressEmpty
                sx={{
                  p: 2.5,
                  borderRadius: 2,
                  bgcolor: 'inherit',
                  border: 'solid 1px',
                }}
              />
            ) : (
              addresses.map((address) => (
                <AddressItem
                  variant="outlined"
                  key={address?.id}
                  addressData={address}
                  action={
                    <IconButton
                      onClick={(event: React.MouseEvent<HTMLElement>) => {
                        handleSelect(event, address);
                      }}
                      sx={{ position: 'absolute', top: 8, right: 8 }}
                    >
                      <Iconify icon="eva:more-vertical-fill" />
                    </IconButton>
                  }
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    bgcolor: 'inherit',
                  }}
                />
              ))
            )}
          </Box>
        </Stack>

        <Divider sx={{ borderStyle: 'dashed', my: 5 }} />

        <Stack spacing={3}>
          <Typography variant="h5">Add New Address</Typography>

          <AccountAddressNewForm onCreate={handleAddNewAddress} />
        </Stack>
      </Stack>

      <CustomPopover open={popover.open} anchorEl={popover.anchorEl} onClose={popover.onClose}>
        <MenuItem
          onClick={() => {
            addressUpdateForm.onTrue();
            popover.onClose();
          }}
        >
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem>

        <MenuItem
          onClick={() => {
            confirm.onTrue();
            popover.onClose();
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" />
          Delete
        </MenuItem>
      </CustomPopover>

      <AddressEditForm
        open={addressUpdateForm.value}
        onClose={() => {
          addressUpdateForm.onFalse();
          setAddressToEdit(undefined);
        }}
        onUpdate={handleUpdateAddress}
        address={addressToEdit as IAddressItem}
      />

      <ConfirmDialog
        open={confirm.value}
        onClose={() => {
          confirm.onFalse();
          setAddressToEdit(undefined);
        }}
        title="Delete"
        content={<>Are you sure want to delete?</>}
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              confirm.onFalse();
              handleDeleteAddress(addressToEdit?.id as string);
              setAddressToEdit(undefined);
            }}
          >
            Delete
          </Button>
        }
      />
    </>
  );
}
