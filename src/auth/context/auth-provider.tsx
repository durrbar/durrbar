'use client';

import { useEffect, useReducer, useCallback, useMemo, useState } from 'react';
import { Auth, Storage } from 'aws-amplify';
import { CognitoHostedUIIdentityProvider, CognitoUser } from '@aws-amplify/auth';
// config
import Amplify from 'src/utils/amplify';
//
import { AuthContext } from './auth-context';
import { ActionMapType, AuthStateType, AuthUserType } from '../types';
import { useRouter } from 'src/routes/hooks';
import { useBoolean } from 'src/hooks/use-boolean';


// ----------------------------------------------------------------------

// NOTE:
// We only build demo at basic level.
// Customer will need to do some extra handling yourself if you want to extend the logic and other features...

// ----------------------------------------------------------------------

enum Types {
  INITIAL = 'INITIAL',
  LOGOUT = 'LOGOUT',
}

type Payload = {
  [Types.INITIAL]: {
    user: AuthUserType;
  };
  [Types.LOGOUT]: undefined;
};

type Action = ActionMapType<Payload>[keyof ActionMapType<Payload>];

const initialState: AuthStateType = {
  user: null,
  loading: true,
};

const reducer = (state: AuthStateType, action: Action) => {
  if (action.type === Types.INITIAL) {
    return {
      loading: false,
      user: action.payload.user,
    };
  }
  if (action.type === Types.LOGOUT) {
    return {
      ...state,
      user: null,
    };
  }
  return state;
};

// ----------------------------------------------------------------------

Amplify;

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export function AuthProvider({ children }: Props) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const [isUserMFA, setIsUserMFA] = useState<any>();

  const router = useRouter();

  const initialize = useCallback(async () => {
    try {
      const currentUser = await Auth.currentAuthenticatedUser();

      if (currentUser) {
        dispatch({
          type: Types.INITIAL,
          payload: {
            user: {
              ...currentUser,
              id: currentUser.attributes.sub,
              displayName: (currentUser.attributes.name) ? `${currentUser.attributes.name}` : `${currentUser.attributes.given_name} ${currentUser.attributes.family_name}`,
              email: currentUser.attributes.email,
              photoURL: (currentUser.attributes.picture) ? await Storage.get(currentUser.attributes.picture) : '',
              role: currentUser["attributes"]["custom:roles"],
            },
          },
        });
      } else {
        dispatch({
          type: Types.INITIAL,
          payload: {
            user: null,
          },
        });
      }
    } catch (error) {
      console.error(error);
      dispatch({
        type: Types.INITIAL,
        payload: {
          user: null,
        },
      });
    }
  }, []);

  useEffect(() => {
    initialize();
  }, [initialize]);

  // LOGIN
  
  const login = useCallback(async (email: string, password: string) => {
    let currentUser;
    currentUser = await Auth.signIn(email, password);

    console.log("currentUser", currentUser)

    if (currentUser?.challengeName === 'SMS_MFA' || currentUser?.challengeName === 'SOFTWARE_TOKEN_MFA' || currentUser?.challengeName === 'SELECT_MFA_TYPE') {
      // You need to get the code from the UI inputs
      setIsUserMFA(currentUser);
      router.push('/auth/login-verify')
    } else {
      dispatch({
        type: Types.INITIAL,
        payload: {
          user: {
            ...currentUser,
            id: currentUser.attributes.sub,
            displayName: (currentUser.attributes.name) ? `${currentUser.attributes.name}` : `${currentUser.attributes.given_name} ${currentUser.attributes.family_name}`,
            email: currentUser.attributes.email,
            photoURL: (currentUser.attributes.picture) ? await Storage.get(currentUser.attributes.picture) : '',
            role: currentUser["attributes"]["custom:roles"],
          },
        },
      })
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // LOGIN WITH MFA

  const loginWithMFA = useCallback(async ( currentUserData: CognitoUser, code: string, mfaType: "SMS_MFA" | "SOFTWARE_TOKEN_MFA" | null | undefined) => {
    const currentUser = await Auth.confirmSignIn(
      currentUserData, // Return object from Auth.signIn()
      code, // Confirmation code
      mfaType // MFA Type e.g. SMS_MFA, SOFTWARE_TOKEN_MFA
    );

    dispatch({
      type: Types.INITIAL,
      payload: {
        user: {
          ...currentUser,
          id: currentUser.attributes.sub,
          displayName: (currentUser.attributes.name) ? `${currentUser.attributes.name}` : `${currentUser.attributes.given_name} ${currentUser.attributes.family_name}`,
          email: currentUser.attributes.email,
          photoURL: (currentUser.attributes.picture) ? await Storage.get(currentUser.attributes.picture) : '',
          role: currentUser["attributes"]["custom:roles"],
        },
      },
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loginWithFacebook  = useCallback(async () => {
    await Auth.federatedSignIn({provider: CognitoHostedUIIdentityProvider.Facebook })
  }, []);

  const loginWithGoogle  = useCallback(async () => {
    await Auth.federatedSignIn({provider: CognitoHostedUIIdentityProvider.Google })
  }, []);

  // REGISTER
  const register = useCallback(
    async (email: string, password: string, firstName: string, lastName: string) => {
      await Auth.signUp({
        username: email,
        password,
        attributes: {
          email,
          given_name: firstName,
          family_name: lastName,
        },
      });
    },
    []
  );

  // CONFIRM REGISTER
  const confirmRegister = useCallback(async (email: string, code: string) => {
    await Auth.confirmSignUp(email, code);
  }, []);

  // RESEND CODE REGISTER
  const resendCodeRegister = useCallback(async (email: string) => {
    await Auth.resendSignUp(email);
  }, []);

  // LOGOUT
  const logout = useCallback(async () => {
    await Auth.signOut();
    dispatch({
      type: Types.LOGOUT,
    });
  }, []);

  // FORGOT PASSWORD
  const forgotPassword = useCallback(async (email: string) => {
    await Auth.forgotPassword(email);
  }, []);

  // NEW PASSWORD
  const newPassword = useCallback(async (email: string, code: string, password: string) => {
    await Auth.forgotPasswordSubmit(email, code, password);
  }, []);

  // CHANGE PASSWORD
  const changePassword = useCallback(async (oldPassword: string, newPassword: string) => {
      const user = await Auth.currentAuthenticatedUser();
      await Auth.changePassword(user, oldPassword, newPassword);
  }, []);

  // ----------------------------------------------------------------------

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';

  const status = state.loading ? 'loading' : checkAuthenticated;

  const memoizedValue = useMemo(
    () => ({
      user: state.user,
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
      isUserMFA,
      //
      login,
      logout,
      register,
      newPassword,
      loginWithMFA,
      forgotPassword,
      changePassword,
      loginWithGoogle,
      confirmRegister,
      loginWithFacebook,
      resendCodeRegister,
    }),
    [
      status,
      state.user,
      isUserMFA,
      //
      login,
      logout,
      register,
      newPassword,
      loginWithMFA,
      forgotPassword,
      changePassword,
      loginWithGoogle,
      confirmRegister,
      loginWithFacebook,
      resendCodeRegister,
    ]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}