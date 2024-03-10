import { createSlice, Dispatch } from '@reduxjs/toolkit';
// types
import { IUserAccountData, IUserAccountSecurityDevice } from 'src/types/user';
//
import { IAddressItem } from 'src/types/address';
import { axiosInstanceB as axios } from 'src/utils/axios';

// ----------------------------------------------------------------------

const initialState: IUserAccountData = {
  devices: [],
  devicesStatus: {
    loading: false,
    empty: false,
    error: null,
  },
  user: {},
  userStatus: {
    loading: false,
    error: null
  },
};

const slice = createSlice({
  name: 'user',
  initialState,
  reducers: {

    // DEVICE
    getUserLoggedInDevicesStart(state) {
      state.devicesStatus.loading = true;
      state.devicesStatus.error = null;
    },
    getUserLoggedInDevicesFailure(state, action) {
      state.devicesStatus.loading = false;
      state.devicesStatus.error = action.payload;
    },
    getUserLoggedInDevicesSuccess(state, action) {
      const devices: IUserAccountSecurityDevice[] = action.payload;
      state.devices = devices;
    },
    deleteUserLoggedInDeviceSuccess(state, action) {
      state.devices = state.devices.filter((device) => device.id !== action.payload);
    },
    deleteUserLoggedInDeviceAllSuccess(state, action) {
      state.devices = action.payload;
    },
    //
    getAuthenticatedUserStart(state) {
      state.userStatus.loading = true;
      state.userStatus.error = null;
    },
    getAuthenticatedUserFailure(state, action) {
      state.userStatus.loading = false;
      state.userStatus.error = action.payload;
    },
    getAuthenticatedUserSuccess(state, action) {
      state.userStatus.loading = false;
      const user: IUserAccountSecurityDevice[] = action.payload;
      state.user = user;
    },
  },
});

// Reducer
export default slice.reducer;

// Actions
export const {
  getUserLoggedInDevicesSuccess,
} = slice.actions;



export function getAuthenticatedUser() {
  return async (dispatch: Dispatch) => {
    dispatch(slice.actions.getAuthenticatedUserStart());
    try {
      const response = await axios
        .get('/api/user');
      dispatch(slice.actions.getAuthenticatedUserSuccess(response));
    } catch (error) {
      dispatch(slice.actions.getAuthenticatedUserFailure(error));
    }
  };
};
