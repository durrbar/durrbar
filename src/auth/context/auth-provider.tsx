'use client';

import { useRouter } from 'next/navigation';
import { useMemo, useEffect, useCallback } from 'react';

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
      const res = await axios.get(endpoints.user.me);

      const { user: resUser } = res.data;

      const user = {
        id: resUser?.id,
        displayName: resUser?.name,
        email: resUser?.email,
        photoURL: resUser?.avatarUrl,
        phoneNumber: resUser?.phone,
        about: resUser?.about,
        role: resUser?.role,
        isPublic: resUser?.isPublic,
        birthday: resUser?.birthday,
        gender: resUser?.gender,
        has2FA: resUser?.has2FA,
        firstName: resUser?.firstName,
        lastName: resUser?.lastName,
      };

      setState({ user: { ...user }, loading: false });
    } catch (error) {
      if (error?.data?.message === 'Your email address is not verified.' && error?.status === 403) {
        router.push('/auth/verify-email');
      } setState({ user: null, loading: false });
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
