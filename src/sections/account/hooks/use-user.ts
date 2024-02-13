import { useCallback } from 'react';
// redux
import { useDispatch, useSelector } from 'src/redux/store';
// types
import { IAddressItem } from 'src/types/address';
import { deleteUserAddressBook, createUserAddressBook, updateUserAddressBook } from 'src/redux/slices/user';

// ----------------------------------------------------------------------

export default function useUser() {

  const dispatch = useDispatch();

  const { user, userStatus, userAddressBook, userAddressBooks, userAddressBookStatus, userAddressBooksStatus } = useSelector(
    (state) => state.user
  );

  const onDeleteUserAddressBook = useCallback(
    (addressId: string) => {
      dispatch(deleteUserAddressBook(addressId));
    },
    [dispatch]
  );

  const onCreateAddressBook = useCallback(
    (addressData: IAddressItem) => {
      dispatch(createUserAddressBook(addressData))
    },
    [dispatch]
  );

  const onUpdateAddressBook = useCallback(
    (addressData: IAddressItem) => {
      dispatch(updateUserAddressBook(addressData))
    },
    [dispatch]
  );

  return {
    user,
    userStatus,
    userAddressBook,
    userAddressBookStatus,
    userAddressBooks,
    userAddressBooksStatus,
    //
    onUpdateAddressBook,
    onCreateAddressBook,
    onDeleteUserAddressBook,
  };
}
