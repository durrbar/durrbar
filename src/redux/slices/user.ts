import { createSlice, Dispatch } from '@reduxjs/toolkit';
import { CognitoUser } from '@aws-amplify/auth';
import { Auth } from 'aws-amplify';
// types
import { IUserAccountData, IUserAccountSecurityDevice } from 'src/types/user';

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
    }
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
    getAuthenticatedUserStart(state) {
        state.userStatus.loading = true;
        state.userStatus.error = null;
    },
    getAuthenticatedUserFailure(state, action) {
        state.userStatus.loading = false;
        state.userStatus.error = action.payload;
    },
    getAuthenticatedUserSuccess(state, action) {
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


export function getUserLoggedInDevices() {
    return async (dispatch: Dispatch) => {
      dispatch(slice.actions.getUserLoggedInDevicesStart());
      try {
        const response = await Auth.fetchDevices();
        dispatch(slice.actions.getUserLoggedInDevicesSuccess(response));
      } catch (error) {
        dispatch(slice.actions.getUserLoggedInDevicesFailure(error));
      }
    };
};

export function deleteUserLoggedInDevice(deviceId: string) {
  return async (dispatch: Dispatch) => {
    try {
      const user: CognitoUser = await Auth.currentAuthenticatedUser();
      const response = user.forgetSpecificDevice(deviceId, {
        onSuccess: (success: string) => {
          console.log('success', success);
        },
        onFailure: (err: Error) => {
          console.error('error', err);
        }
      });
      dispatch(slice.actions.deleteUserLoggedInDeviceSuccess(response));
    } catch (error) {
      console.error(error);
    }
  };
}

export function deleteUserLoggedInDeviceAll() {
  return async (dispatch: Dispatch) => {
    try {
      const user: CognitoUser = await Auth.currentAuthenticatedUser();
      const response = user.forgetDevice({
        onSuccess: (success: string) => {
          console.log('success', success);
        },
        onFailure: (err: Error) => {
          console.error('error', err);
        }
      });
      dispatch(slice.actions.deleteUserLoggedInDeviceAllSuccess(response));
    } catch (error) {
      console.error(error);
    }
  };
}

export function getAuthenticatedUser() {
    return async (dispatch: Dispatch) => {
      dispatch(slice.actions.getAuthenticatedUserStart());
      try {
        const response = await Auth.currentAuthenticatedUser();
        dispatch(slice.actions.getAuthenticatedUserSuccess(response));
      } catch (error) {
        dispatch(slice.actions.getAuthenticatedUserFailure(error));
      }
    };
};