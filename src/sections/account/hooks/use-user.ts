import { useCallback } from 'react';
// redux
import { useDispatch, useSelector } from 'src/redux/store';
// _mock
import { PRODUCT_CHECKOUT_STEPS } from 'src/_mock/_product';
// routes
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
// types
import { IAddressItem } from 'src/types/address';
import { ICheckoutCartItem } from 'src/types/product';
import { deleteUserLoggedInDevice, deleteUserLoggedInDeviceAll, deleteUserAddressBook, createUserAddressBook } from 'src/redux/slices/user';

// ----------------------------------------------------------------------

export default function useUser() {

  const dispatch = useDispatch();

  const { devices, devicesStatus, user, userStatus, userAddressBook, userAddressBooks, userAddressBookStatus, userAddressBooksStatus } = useSelector(
    (state) => state.user
  );

  const onDeleteUserLoggedInDevice = useCallback(
    (deviceId: string) => {
      dispatch(deleteUserLoggedInDevice(deviceId));
    },
    [dispatch]
  );

  const onDeleteUserLoggedInDeviceAll = useCallback(
    () => {
      dispatch(deleteUserLoggedInDeviceAll());
    },
    [dispatch]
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
    }, [dispatch])

  return {
    devices,
    devicesStatus,
    user,
    userStatus,
    userAddressBook,
    userAddressBookStatus,
    userAddressBooks,
    userAddressBooksStatus,
    //
    onCreateAddressBook,
    onDeleteUserAddressBook,
    onDeleteUserLoggedInDevice,
    onDeleteUserLoggedInDeviceAll
  };
}
