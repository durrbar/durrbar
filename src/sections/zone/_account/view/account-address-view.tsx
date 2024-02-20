'use client';

// @mui
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';

import Stack, { StackProps } from '@mui/material/Stack';
import Iconify from 'src/components/iconify';
import { useBoolean } from 'src/hooks/use-boolean';
//

import { useUser } from '../hooks';
import { useCallback, useEffect, useState } from 'react';
import { IAddressItem } from 'src/types/address';
import Label from 'src/components/label/label';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { Button, Card, CardHeader, Divider, MenuItem, Typography } from '@mui/material';
import { AddressEditForm, AddressNewForm } from 'src/sections/address';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
import AccountAddressNewForm from '../account-address-new-form';
import AddressItem from '../account-address-item';
// api
import { useGetAddresses } from 'src/api/user';

// ----------------------------------------------------------------------

export default function AccountAddressView() {
  const { addresses, addressesEmpty, addressesLoading } = useGetAddresses();

  const [addressId, setAddressId] = useState<IAddressItem>();

  const popover = usePopover();

  const addressUpdateForm = useBoolean();

  const confirm = useBoolean();

  const { onDeleteUserAddressBook, onCreateAddressBook, onUpdateAddressBook } = useUser();

  const handleAddNewAddress = useCallback(
    async (addressData: IAddressItem) => {
      onCreateAddressBook(addressData);
    },
    [onCreateAddressBook]
  );

  const handleUpdateAddress = useCallback(
    async (addressData: IAddressItem) => {
      onUpdateAddressBook(addressData);
    },
    [onUpdateAddressBook]
  );

  const handleDeleteAddress = useCallback(
    async (id: string) => {
      onDeleteUserAddressBook(id);
    },
    [onDeleteUserAddressBook]
  );

  const handleSelectedId = useCallback(
    (event: React.MouseEvent<HTMLElement>, address: IAddressItem) => {
      popover.onOpen(event);
      setAddressId(address);
    },
    [popover]
  );

  const handleClose = useCallback(() => {
    popover.onClose();
    // setAddressId(null);
  }, [popover]);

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
            {!addressesLoading &&
              !addressesEmpty &&
              addresses.map((address) => (
                <AddressItem
                  variant="outlined"
                  key={address?.id}
                  addressData={address}
                  action={
                    <IconButton
                      onClick={(event: React.MouseEvent<HTMLElement>) => {
                        handleSelectedId(event, address);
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
              ))}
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
            popover.onClose();
            console.info('SET AS PRIMARY', addressId);
            setAddressId(undefined);
          }}
        >
          <Iconify icon="eva:star-fill" />
          Set as primary
        </MenuItem>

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
          setAddressId(undefined);
        }}
        onUpdate={handleUpdateAddress}
        address={addressId as IAddressItem}
      />

      <ConfirmDialog
        open={confirm.value}
        onClose={() => {
          confirm.onFalse();
          setAddressId(undefined);
        }}
        title="Delete"
        content={<>Are you sure want to delete?</>}
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              confirm.onFalse();
              handleDeleteAddress(addressId?.id as string);
              setAddressId(undefined);
            }}
          >
            Delete
          </Button>
        }
      />
    </>
  );
}
