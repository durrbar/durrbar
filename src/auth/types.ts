export type ActionMapType<M extends { [index: string]: any }> = {
  [Key in keyof M]: M[Key] extends undefined
  ? {
    type: Key;
  }
  : {
    type: Key;
    payload: M[Key];
  };
};

export type AuthUserType = null | Record<string, any>;

export type AuthStateType = {
  status?: string;
  loading: boolean;
  user: AuthUserType;
};

// ----------------------------------------------------------------------

type CanRemove = {
  login?: (email: string, password: string) => Promise<void>;
  register?: (
    email: string,
    password: string,
    firstName: string,
    lastName: string
  ) => Promise<void>;
  //
  loginWithGoogle?: () => Promise<void>;
  loginWithGithub?: () => Promise<void>;
  loginWithTwitter?: () => Promise<void>;
  loginWithFacebook?: () => Promise<void>;
  //
  confirmRegister?: (email: string, code: string) => Promise<void>;
  forgotPassword?: (email: string) => Promise<void>;
  resendCodeRegister?: (email: string) => Promise<void>;
  newPassword?: (email: string, token: string, password: string, password_confirmation: string) => Promise<void>;
};

export type AuthContextType = CanRemove & {
  user: AuthUserType;
  loading: boolean;
  authenticated: boolean;
  unauthenticated: boolean;
  // LOGIN
  login: (email: string, password: string) => Promise<unknown>;
  loginWithMFA: (code: string) => Promise<void>;
  loginWithFacebook: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;

  // REGISTER
  register: (
    email: string,
    password: string,
    firstName: string,
    lastName: string
  ) => Promise<unknown>;
  confirmRegister: (email: string, code: string) => Promise<void>;
  resendCodeRegister: () => Promise<void>;

  //
  updateProfileInfo: (data: Record<string, any>) => Promise<void>;

  // PASSWORD
  confirmPassword: (password: string) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  changePassword: (current_password: string, password: string, password_confirmation: string) => Promise<void>;
  newPassword: (email: string, token: string, password: string, password_confirmation: string) => Promise<void>;
  // MFA
  enableMFA: (returnTo?: string) => Promise<unknown>;
  disableMFA: (returnTo?: string) => Promise<unknown>;
  confirmMFA: (code: string, returnTo?: string) => Promise<unknown>;
  mfaQrCode: (returnTo?: string) => Promise<unknown>;
  mfaRecoveryCodes: (returnTo?: string) => Promise<unknown>;
  //
  logout: () => Promise<unknown>;
};

// ----------------------------------------------------------------------
