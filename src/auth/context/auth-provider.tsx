'use client';

import { useMemo, useEffect, useCallback } from 'react';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useSetState } from 'src/hooks/use-set-state';

import axios, { endpoints } from 'src/utils/axios-old';

import { AuthContext } from './auth-context';

import type { AuthState } from '../types';

// ----------------------------------------------------------------------

// NOTE:
// We only build demo at basic level.
// Customer will need to do some extra handling yourself if you want to extend the logic and other features...

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export function AuthProvider({ children }: Props) {
  const { state, setState } = useSetState<AuthState>({
    user: null,
    loading: true,
  });


  const router = useRouter();

  const checkUserSession = useCallback(async () => {
    try {
      const { data } = await axios.get(endpoints.user.me);

      const { user: resUser } = data;

      if (!resUser.emailVerifiedAt) {
        router.push(paths.auth.verify);
        return;
      }

      const user = {
        displayName: resUser?.name,
        photoURL: resUser?.avatarUrl,
        phoneNumber: resUser?.phone,
        ...resUser
      };

      setState({ user: { ...user }, loading: false });
    } catch (error) {
      if (error.response?.status === 401) {
        setState({ user: null, loading: false });
        return;
      }

      setState({ user: null, loading: false });
    }
  }, [router, setState]);

  useEffect(() => {
    checkUserSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  // ----------------------------------------------------------------------

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';

  const status = state.loading ? 'loading' : checkAuthenticated;

  const memoizedValue = useMemo(
    () => ({
      user: state.user
        ? {
          ...state.user,
          role: state.user?.role ?? 'admin',
        }
        : null,
      checkUserSession,
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
    }),
    [checkUserSession, state.user, status]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}
