'use client';

import { createContext } from 'react';

import { LaravelContextType } from '../types';

// ----------------------------------------------------------------------

export const AuthContext = createContext({} as LaravelContextType);
