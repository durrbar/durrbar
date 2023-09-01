import { createSlice, Dispatch } from '@reduxjs/toolkit';
import { CognitoUser, GRAPHQL_AUTH_MODE } from '@aws-amplify/auth';
import { API, Auth } from 'aws-amplify';
// types
import { IUserAccountData, IUserAccountSecurityDevice } from 'src/types/user';
//
import { listAddressBooks, getAddressBook } from 'src/graphql/queries';
import { IAddressItem } from 'src/types/address';
// AWS
import { createAddressBook, deleteAddressBook, updateAddressBook } from 'src/graphql/mutations';
import { CreateAddressBookInput, CreateAddressBookMutation, 
         DeleteAddressBookInput, UpdateAddressBookMutation, 
         UpdateAddressBookInput, DeleteAddressBookMutation } from 'src/API';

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
    userAddressBook: {
      name: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    userAddressBookStatus: {
      loading: false,
      error: null
    },
    userAddressBooks: [],
    userAddressBooksStatus: {
      loading: false,
      empty: false,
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

    // userAddressBook
    getUserAddressBookStart(state) {
      state.userAddressBookStatus.loading = true;
      state.userAddressBookStatus.error = null;
    },
    getUserAddressBookFailure(state, action) {
      state.userAddressBookStatus.loading = false;
      state.userAddressBookStatus.error = action.payload;
    },
    getUserAddressBookSuccess(state, action) {
      state.userAddressBookStatus.loading = false;
      const userAddressBook: IAddressItem = action.payload.data.getAddressBook;
      state.userAddressBook = userAddressBook;
    },
    getUserAddressBooksStart(state) {
      state.userAddressBooksStatus.loading = true;
      state.userAddressBooksStatus.error = null;
    },
    getUserAddressBooksFailure(state, action) {
      state.userAddressBooksStatus.loading = false;
      state.userAddressBooksStatus.error = action.payload;
    },
    getUserAddressBooksSuccess(state, action) {
      state.userAddressBooksStatus.loading = false;
      const userAddressBooks: IAddressItem[] = action.payload.data.listAddressBooks.items;
      state.userAddressBooks = userAddressBooks;
    },    
    deleteUserAddressBookSuccess(state, action) {
      state.userAddressBooks = state.userAddressBooks.filter((address) => address.id !== action.payload.data.deleteAddressBook.id);
    },   
    createUserAddressBookSuccess(state, action) {
      state.userAddressBooks.push(action.payload.data.createAddressBook) as unknown as IAddressItem[];
      state.userAddressBooks.sort();
    },
    updateUserAddressBookSuccess(state, action) {
      state.userAddressBooksStatus.loading = false;
      state.userAddressBooks = state.userAddressBooks.filter((address) => address.id !== action.payload.data.updateAddressBook.id);
      state.userAddressBooks.push(action.payload.data.updateAddressBook) as unknown as IAddressItem[];
    }
  },
});

// Reducer
export default slice.reducer;

// Actions
export const {
  getUserLoggedInDevicesSuccess,
  getUserAddressBookSuccess,
  getUserAddressBooksSuccess,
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

export function createUserAddressBook(addressData: IAddressItem) {
  const { name, city, state, address, zipCode, country, addressType, phoneNumber, primary } = addressData;
  return async (dispatch: Dispatch) => {
    try {
      
      const createInput: CreateAddressBookInput = {
        name,
        city,
        state,
        address,
        country,
        zipCode,
        phoneNumber,
        primary,
        addressType,
      }

      const response = (await API.graphql({
        authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
        query: createAddressBook,
        variables: {
          input: createInput
        }
      })) as { data: CreateAddressBookMutation; error: any[] };

      dispatch(slice.actions.createUserAddressBookSuccess(response));
    } catch (error) {
      console.error(error);
    }
  };
}

export function getUserAddressBook(addressId: string) {
  return async (dispatch: Dispatch) => {
    dispatch(slice.actions.getUserAddressBookStart());
    try {
      const response = await API.graphql({
        authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
        query: getAddressBook,
        variables: {
          id: addressId
        }
      });
      dispatch(slice.actions.getUserAddressBookSuccess(response));
    } catch (error) {
      dispatch(slice.actions.getUserAddressBookFailure(error));
    }
  };
};

export function getUserAddressBooks() {
  return async (dispatch: Dispatch) => {
    dispatch(slice.actions.getUserAddressBooksStart());
    try {
      const response = await API.graphql({
        query: listAddressBooks,
        authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS
      });
      dispatch(slice.actions.getUserAddressBooksSuccess(response));
    } catch (error) {
      dispatch(slice.actions.getUserAddressBooksFailure(error));
    }
  };
};

export function deleteUserAddressBook(addressId: string) {
  return async (dispatch: Dispatch) => {
    try {
      
      const deleteInput: DeleteAddressBookInput = {
        id: addressId
      }
      const response = (await API.graphql({
        authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
        query: deleteAddressBook,
        variables: {
          input: deleteInput
        }
      })) as { data: DeleteAddressBookMutation; error: any[] };
      dispatch(slice.actions.deleteUserAddressBookSuccess(response));
    } catch (error) {
      console.error(error);
    }
  };
}

export function updateUserAddressBook(addressData: IAddressItem) {
  const { id, name, city, state, address, zipCode, country, addressType, phoneNumber, primary } = addressData;
  
  return async (dispatch: Dispatch) => {
    try {
      
      const updateInput: UpdateAddressBookInput = {
        id: id as string,
        name,
        city,
        state,
        address,
        country,
        zipCode,
        phoneNumber,
        primary,
        addressType,
      }

      const response = (await API.graphql({
        authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
        query: updateAddressBook,
        variables: {
          input: updateInput
        }
      })) as { data: UpdateAddressBookMutation; error: any[] };

      dispatch(slice.actions.updateUserAddressBookSuccess(response));
    } catch (error) {
      console.error(error);
    }
  };
}