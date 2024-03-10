'use client';

import { useMemo, useEffect, useReducer, useCallback } from 'react';

import axios, { endpoints } from 'src/utils/axios';

import { AuthContext } from './auth-context';
import { setSession, isValidToken } from './utils';
import { AuthUserType, ActionMapType, AuthStateType } from '../types';
import { useRouter } from 'next/navigation';
import { paths } from 'src/routes/paths';
// import useSWR from 'swr';

// ----------------------------------------------------------------------

// NOTE:
// We only build demo at basic level.
// Customer will need to do some extra handling yourself if you want to extend the logic and other features...

// ----------------------------------------------------------------------

enum Types {
  INITIAL = 'INITIAL',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  LOGOUT = 'LOGOUT',
}

type Payload = {
  [Types.INITIAL]: {
    user: AuthUserType;
  };
  [Types.LOGIN]: {
    user: AuthUserType;
  };
  [Types.REGISTER]: {
    user: AuthUserType;
  };
  [Types.LOGOUT]: undefined;
};

type ActionsType = ActionMapType<Payload>[keyof ActionMapType<Payload>];

// ----------------------------------------------------------------------

const initialState: AuthStateType = {
  user: null,
  loading: true,
};

const reducer = (state: AuthStateType, action: ActionsType) => {
  if (action.type === Types.INITIAL) {
    return {
      loading: false,
      user: action.payload.user,
    };
  }
  if (action.type === Types.LOGIN) {
    return {
      ...state,
      user: action.payload.user,
    };
  }
  if (action.type === Types.REGISTER) {
    return {
      ...state,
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

// const csrf = () => axios.get('/sanctum/csrf-cookie');

// ----------------------------------------------------------------------

const STORAGE_KEY = 'accessToken';

type Props = {
  children: React.ReactNode;
};

export function AuthProvider({ children }: Props) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const router = useRouter();

  const initialize = useCallback(async () => {
    try {
      // const accessToken = sessionStorage.getItem(STORAGE_KEY);

      // if (accessToken && isValidToken(accessToken)) {
      //   setSession(accessToken);

      const res = await axios
        .get(endpoints.user.me)
        .then((res) => res.data)
        .catch((error) => {
          if (error?.response?.status !== 409) throw error;

          router.push('/auth/email-verify');
        });
      console.log('user', res);
      const { user } = res.data;

      dispatch({
        type: Types.INITIAL,
        payload: {
          user: {
            ...user,
            role: 'admin',
            // accessToken,
          },
        },
      });
      // } else {
      //   dispatch({
      //     type: Types.INITIAL,
      //     payload: {
      //       user: null,
      //     },
      //   });
      // }
    } catch (error) {
      if (error?.message === 'Your email address is not verified.')
        router.push('/auth/email-verify');
      dispatch({
        type: Types.INITIAL,
        payload: {
          user: null,
        },
      });
    }
  }, [router]);

  useEffect(() => {
    initialize();
  }, [initialize]);

  // LOGIN
  const login = useCallback(async (email: string, password: string) => {
    const data = {
      email,
      password,
    };

    // await csrf();
    axios
      .post(endpoints.auth.login, data)
      .then((res) => {
        res.data;

        const { user } = res.data;

        dispatch({
          type: Types.LOGIN,
          payload: {
            user: {
              ...user,
              role: 'admin',
              // accessToken,
            },
          },
        });
      })
      .catch((error) => {
        throw error;
      });

    // setSession(accessToken);
  }, []);

  const loginWithFacebook = useCallback(async () => {
    //
  }, []);

  const loginWithGoogle = useCallback(async () => {
    //
  }, []);

  // REGISTER
  const register = useCallback(
    async (email: string, password: string, firstName: string, lastName: string) => {
      const data = {
        email,
        password,
        password_confirmation: password,
        name: firstName + ' ' + lastName,
        first_name: firstName,
        last_name: lastName,
      };

      // await csrf();
      axios.post(endpoints.auth.register, data).then((res) => {
        res.data;

        const { user } = res.data;

        // sessionStorage.setItem(STORAGE_KEY, accessToken);

        dispatch({
          type: Types.REGISTER,
          payload: {
            user: {
              ...user,
              role: 'admin',
              // accessToken,
            },
          },
        });
      });
    },
    []
  );

  const resendCodeRegister = useCallback(async () => {
    // await csrf();
    const res = await axios.post(endpoints.auth.resendCodeEmailVerification);

    console.log('resendCodeRegister', res);
  }, []);

  const confirmRegister = useCallback(async (email: string, code: string) => {
    //
  }, []);

  //
  const updateProfileInfo = useCallback(async (data: Record<string, any>) => {
    // await csrf();
    const res = await axios.put(endpoints.user.updateProfileInfo, data);

    console.log('updateProfileInfo', res);
  }, []);

  // CHANGE PASSWORD
  const changePassword = useCallback(
    async (oldPassword: string, newPassword: string) => {
      const data = {
        oldPassword,
        newPassword,
      };

      // await csrf();
      await axios
        .post(endpoints.user.changePassword, data)
        .then((res) => res.data)
        .catch((error) => {
          if (error.response.status !== 409) throw error;

          router.push('/auth/email-verify');
        });
    },
    [router]
  );

  // NEW PASSWORD
  const newPassword = useCallback(
    async (email: string, token: string, password: string, password_confirmation: string) => {
      const data = {
        email,
        token,
        password,
        password_confirmation,
      };

      // await csrf();
      await axios
        .post(endpoints.auth.newPassword, data)
        .then((res) => res.data)
        .catch((error) => {
          if (error.response.status !== 409) throw error;

          router.push('/auth/email-verify');
        });
    },
    [router]
  );

  // FORGOT PASSWORD
  const forgotPassword = useCallback(
    async (email: string) => {
      const data = {
        email,
      };

      // await csrf();
      await axios
        .post(endpoints.auth.forgotPassword, data)
        .then((res) => res.data)
        .catch((error) => {
          if (error.response.status !== 409) throw error;

          router.push('/auth/email-verify');
        });
    },
    [router]
  );

  // CONFIRM PASSWORD
  const confirmPassword = useCallback(async (password: string) => {
    const data = {
      password,
    };

    // await csrf();
    axios
      .post(endpoints.user.confirmPassword, data)
      .then((res) => res.data)
      .catch((error) => {
        if (error.response.status !== 409) throw error;
      });
  }, []);

  // MFA LOGIN
  const loginWithMFA = useCallback(async (code: string) => {
    const data = {
      code,
    };
    // await csrf();
    const res = await axios
      .post(endpoints.auth.login, data)
      .then((res) => res.data)
      .catch((error) => {
        console.log(error);
      });

    // const { user } = res.data;
    console.log('res', res);

    dispatch({
      type: Types.LOGIN,
      payload: {
        user: {
          // ...user,
          role: 'admin',
        },
      },
    });
  }, []);

  // MFA ENABLE
  const enableMFA = useCallback(
    async (returnTo?: string) => {
      // await csrf();
      axios
        .post(endpoints.user.twoFactorAuthentication)
        .then((res) => res.data)
        .catch((error) => {
          console.error(error);
          if (error?.message === 'Password confirmation required.') {
            const {
              auth: { confirmPassword },
            } = paths;

            if (returnTo) {
              const href = `${confirmPassword}?${returnTo}`;
              router.push(href);
            }
          }
        });
    },
    [router]
  );

  // MFA DISENABLE
  const disableMFA = useCallback(
    async (returnTo?: string) => {
      // await csrf();
      const res = await axios
        .delete(endpoints.user.twoFactorAuthentication)
        .then((res) => res.data)
        .catch((error) => {
          console.error(error);
          if (error?.message === 'Password confirmation required.') {
            const {
              auth: { confirmPassword },
            } = paths;

            if (returnTo) {
              const href = `${confirmPassword}?${returnTo}`;
              router.push(href);
            }
          }
        });

      console.log('res', res);
      return res;
    },
    [router]
  );

  // MFA CONFIRM
  const confirmMFA = useCallback(
    async (code: string, returnTo?: string) => {
      // await csrf();
      const res = await axios
        .post(endpoints.user.confirmedTwoFactorAuthentication, code)
        .then((res) => res.data)
        .catch((error) => {
          console.error(error);
          if (error?.message === 'Password confirmation required.') {
            const {
              user: { confirmPassword },
            } = endpoints;

            if (returnTo) {
              const href = `${confirmPassword}?${returnTo}`;
              router.push(href);
            }
          }
        });

      console.log('res', res);
    },
    [router]
  );

  // MFA QR CODE
  const mfaQrCode = useCallback(
    async (returnTo?: string) => {
      const res = await axios
        .get(endpoints.user.twoFactorQrCode)
        .then((res) => res.data)
        .catch((error) => {
          console.error(error);
          if (error?.message === 'Password confirmation required.') {
            const {
              user: { confirmPassword },
            } = endpoints;

            if (returnTo) {
              const href = `${confirmPassword}?${returnTo}`;
              router.push(href);
            }
          }
        });
      console.log('res', res);
    },
    [router]
  );

  // MFA RECOVERY CODES
  const mfaRecoveryCodes = useCallback(
    async (returnTo?: string) => {
      const res = await axios
        .get(endpoints.user.twoFactorQrCode)
        .then((res) => res.data)
        .catch((error) => {
          console.error(error);
          if (error?.message === 'Password confirmation required.') {
            const {
              user: { confirmPassword },
            } = endpoints;

            if (returnTo) {
              const href = `${confirmPassword}?${returnTo}`;
              router.push(href);
            }
          }
        });
      console.log('res', res);
    },
    [router]
  );

  // LOGOUT
  const logout = useCallback(async () => {
    // setSession(null);
    // await csrf();
    axios
      .post(endpoints.auth.logout)
      .then((res) => {
        console.log(res); // this one failed with 419 csrf token mismatch

        dispatch({
          type: Types.LOGOUT,
        });
      })
      .catch((error) => {
        throw error;
      });
  }, []);

  // ----------------------------------------------------------------------

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';

  const status = state.loading ? 'loading' : checkAuthenticated;

  const memoizedValue = useMemo(
    () => ({
      user: state.user,
      method: 'laravel',
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
      //
      login,
      loginWithMFA,
      loginWithFacebook,
      loginWithGoogle,
      //
      register,
      //
      updateProfileInfo,
      //
      confirmPassword,
      newPassword,
      forgotPassword,
      changePassword,
      resendCodeRegister,
      confirmRegister,
      //
      enableMFA,
      disableMFA,
      confirmMFA,
      mfaQrCode,
      mfaRecoveryCodes,
      //
      logout,
    }),
    [
      changePassword,
      confirmMFA,
      confirmPassword,
      confirmRegister,
      disableMFA,
      enableMFA,
      forgotPassword,
      login,
      loginWithFacebook,
      loginWithGoogle,
      loginWithMFA,
      logout,
      mfaQrCode,
      mfaRecoveryCodes,
      newPassword,
      register,
      resendCodeRegister,
      state.user,
      status,
      updateProfileInfo,
    ]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}
