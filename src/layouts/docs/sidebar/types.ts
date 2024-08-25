import type { ButtonBaseProps } from '@mui/material/ButtonBase';

// ----------------------------------------------------------------------

export type NavItemStateProps = {
  active?: boolean;
};

export type NavItemBase = {
  path: string;
  title: string;
};

export type NavItemProps = ButtonBaseProps & NavItemStateProps & NavItemBase;

