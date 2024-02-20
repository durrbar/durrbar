'use client';

import { useMemo, useEffect, useReducer, useCallback } from 'react';

import { endpoints, axiosInstanceB as axios } from 'src/utils/axios';

import { AuthContext } from './auth-context';
import { setSession, isValidToken } from './utils';
import { AuthUserType, ActionMapType, AuthStateType } from '../types';
import { useRouter } from 'next/navigation';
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
        .get(endpoints.auth.laravel.me)
        .then((res) => res.data)
        .catch((error) => {
          if (error?.response?.status !== 409) throw error;

          router.push('/auth/verify-email');
        });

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
      if (error?.message === 'Your email address is not verified.') router.push('/auth/verify');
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
  const login = useCallback(
    async (email: string, password: string) => {
      // await csrf();

      const data = {
        email,
        password,
      };

      const res = await axios
        .post(endpoints.auth.laravel.login, data)
        .then((res) => res.data)
        .catch((error) => {
          if (error.response.status !== 409) throw error;

          router.push('/verify-email');
        });

      const { user } = res.data;

      // setSession(accessToken);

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
    },
    [router]
  );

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

      const res = await axios.post(endpoints.auth.laravel.register, data);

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
    },
    []
  );

  const resendCodeRegister = useCallback(async () => {
    const res = await axios.post(endpoints.auth.laravel.resendCodeEmailVerification);

    console.log('resendCodeRegister', res);
  }, []);

  const confirmRegister = useCallback(async (email: string, code: string) => {
    //
  }, []);

  // CHANGE PASSWORD
  const changePassword = useCallback(
    async (oldPassword: string, newPassword: string) => {
      // await csrf();

      const data = {
        oldPassword,
        newPassword,
      };

      const res = await axios
        .post(endpoints.auth.laravel.login, data)
        .then((res) => res.data)
        .catch((error) => {
          if (error.response.status !== 409) throw error;

          router.push('/verify-email');
        });

      const { user } = res.data;

      // setSession(accessToken);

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
    },
    [router]
  );

  // NEW PASSWORD
  const newPassword = useCallback(
    async (email: string, token: string, password: string, password_confirmation: string) => {
      // await csrf();

      const data = {
        email,
        token,
        password,
        password_confirmation,
      };

      const res = await axios
        .post(endpoints.auth.laravel.newPassword, data)
        .then((res) => res.data)
        .catch((error) => {
          if (error.response.status !== 409) throw error;

          router.push('/verify-email');
        });

      const { user } = res.data;

      // setSession(accessToken);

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
    },
    [router]
  );

  // FORGOT PASSWORD
  const forgotPassword = useCallback(
    async (email: string) => {
      // await csrf();

      const data = {
        email,
      };

      const res = await axios
        .post(endpoints.auth.laravel.forgotPassword, data)
        .then((res) => res.data)
        .catch((error) => {
          if (error.response.status !== 409) throw error;

          router.push('/verify-email');
        });

      const { user } = res.data;

      // setSession(accessToken);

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
    },
    [router]
  );

  // CONFIRM PASSWORD
  const confirmPassword = useCallback(async (password: string) => {
    const data = {
      password,
    };

    const res = await axios
      .post(endpoints.auth.laravel.forgotPassword, data)
      .then((res) => res.data)
      .catch((error) => {
        if (error.response.status !== 409) throw error;
      });

    console.log('confirmPassword', res);
  }, []);

  // MFA LOGIN
  const loginWithMFA = useCallback(
    async (code: string) => {
      // await csrf();

      const data = {
        code,
      };

      const res = await axios
        .post(endpoints.auth.laravel.login, data)
        .then((res) => res.data)
        .catch((error) => {
          if (error.response.status !== 409) throw error;

          router.push('/verify-email');
        });

      const { user } = res.data;

      // setSession(accessToken);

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
    },
    [router]
  );

  // LOGOUT
  const logout = useCallback(async () => {
    // setSession(null);
    await axios.post(endpoints.auth.laravel.logout);
    dispatch({
      type: Types.LOGOUT,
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
      confirmPassword,
      newPassword,
      forgotPassword,
      changePassword,
      resendCodeRegister,
      confirmRegister,
      //
      logout,
    }),
    [
      changePassword,
      confirmPassword,
      confirmRegister,
      forgotPassword,
      login,
      loginWithFacebook,
      loginWithGoogle,
      loginWithMFA,
      logout,
      newPassword,
      register,
      resendCodeRegister,
      state.user,
      status,
    ]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}
