// types
import type { IAddressItem } from 'src/types/address';

import { useState, useCallback } from 'react';

// @mui
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';

// hooks
import { useBoolean } from 'src/hooks/use-boolean';

//
import { createAddress, deleteAddress, updateAddress } from 'src/api/user/address';

// components
import Iconify from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// sections
import { AddressItem, AddressNewForm, AddressEditForm } from '../address';

// ----------------------------------------------------------------------

type Props = {
  addressBook: IAddressItem[];
};

export default function AccountBillingAddress({ addressBook }: Props) {
  const [addressToEdit, setAddressToEdit] = useState<IAddressItem>();

  const emptyAddress = !addressBook?.length;

  const popover = usePopover();

  const addressNewForm = useBoolean();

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

  const handleSelectedId = useCallback(
    (event: React.MouseEvent<HTMLElement>, id: IAddressItem) => {
      popover.onOpen(event);
      setAddressToEdit(id);
    },
    [popover]
  );

  // const handleClose = useCallback(() => {
  //   popover.onClose();
  //   // setAddressId(null);
  // }, [popover]);

  return (
    <>
      <Card>
        <CardHeader
          title="Address Book"
          action={
            <Button
              size="small"
              color="primary"
              startIcon={<Iconify icon="mingcute:add-line" />}
              onClick={addressNewForm.onTrue}
            >
              Address
            </Button>
          }
        />

        <Stack spacing={2.5} sx={{ p: 3 }}>
          {emptyAddress && <Typography align="center">No address saved yet.</Typography>}

          {!emptyAddress &&
            addressBook.map((address) => (
              <AddressItem
                variant="outlined"
                key={address.id}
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
                  borderRadius: 1,
                }}
              />
            ))}
        </Stack>
      </Card>

      <CustomPopover open={popover.open} onClose={popover.onClose}>
        <MenuItem
          onClick={() => {
            popover.onClose();
            console.info('SET AS PRIMARY', addressToEdit);
            setAddressToEdit(undefined);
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

      <AddressNewForm
        open={addressNewForm.value}
        onClose={addressNewForm.onFalse}
        onCreate={handleAddNewAddress}
      />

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
