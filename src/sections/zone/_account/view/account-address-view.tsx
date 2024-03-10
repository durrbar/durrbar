'use client';

// @mui
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';

import Stack from '@mui/material/Stack';
import Iconify from 'src/components/iconify';
import { useBoolean } from 'src/hooks/use-boolean';
//

import { Fragment, useCallback, useState } from 'react';
import { IAddressItem } from 'src/types/address';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { Button, Divider, MenuItem, Typography, alpha } from '@mui/material';
import { AddressEditForm } from 'src/sections/address';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
import AccountAddressNewForm from '../address/account-address-new-form';
import AddressItem, { AddressSkeleton, AddressEmpty } from '../address/account-address-item';
// api
import { useGetAddresses, createAddress, updateAddress, deleteAddress } from 'src/api/user/address';

// ----------------------------------------------------------------------

export default function AccountAddressView() {
  const { addresses, addressesEmpty, addressesLoading } = useGetAddresses();

  const [address, setAddress] = useState<IAddressItem>();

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
    (event: React.MouseEvent<HTMLElement>, address: IAddressItem) => {
      popover.onOpen(event);
      setAddress(address);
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
                <Fragment key={index}>
                  <AddressSkeleton
                    sx={{
                      p: 2.5,
                      borderRadius: 2,
                      bgcolor: 'inherit',
                      border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.16)}`,
                    }}
                  />
                </Fragment>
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

      <CustomPopover open={popover.open} onClose={popover.onClose}>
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
          setAddress(undefined);
        }}
        onUpdate={handleUpdateAddress}
        address={address as IAddressItem}
      />

      <ConfirmDialog
        open={confirm.value}
        onClose={() => {
          confirm.onFalse();
          setAddress(undefined);
        }}
        title="Delete"
        content={<>Are you sure want to delete?</>}
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              confirm.onFalse();
              handleDeleteAddress(address?.id as string);
              setAddress(undefined);
            }}
          >
            Delete
          </Button>
        }
      />
    </>
  );
}
