import { useCallback } from 'react';
// redux
import { useDispatch, useSelector } from 'src/redux/store';
// types
import { IAddressItem } from 'src/types/address';

// ----------------------------------------------------------------------

export default function useUser() {

  const dispatch = useDispatch();

  const { user, userStatus, } = useSelector(
    (state) => state.user
  );

  return {
    user,
    userStatus,
    //
  };
}
