'use client';

// @mui
import type { Theme, SxProps } from '@mui/material/styles';

import { m } from 'framer-motion';

import { Box } from '@mui/material';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

// assets
import { ForbiddenIllustration } from 'src/assets/illustrations';

// components
import { varBounce } from 'src/components/animate';

// hooks
import { useAuthContext } from '../hooks';

// ----------------------------------------------------------------------

type RoleBasedGuardProp = {
  hasContent?: boolean;
  roles?: string[];
  children: React.ReactNode;
  sx?: SxProps<Theme>;
};

export default function RoleBasedGuard({ hasContent, roles, children, sx }: RoleBasedGuardProp) {
  // Logic here to get current user role
  const { user } = useAuthContext();

  // const router = useRouter();

  const currentRole = user?.role; // admin;

  if (typeof roles !== 'undefined' && !roles.includes(currentRole)) {
    return hasContent ? (
      <Container
        sx={{
          display: 'flex',
          height: '100vh',
          justifyContent: 'center',
          textAlign: 'center',
          ...sx,
        }}
      >
        <Box sx={{ my: 'auto' }}>
          <m.div variants={varBounce().in}>
            <Typography variant="h3" paragraph>
              Permission Denied
            </Typography>
          </m.div>

          <m.div variants={varBounce().in}>
            <Typography sx={{ color: 'text.secondary' }}>
              You do not have permission to access this page
            </Typography>
          </m.div>

          <m.div variants={varBounce().in}>
            <ForbiddenIllustration
              sx={{
                height: 260,
                my: { xs: 5, sm: 10 },
              }}
            />
          </m.div>
        </Box>
      </Container>
    ) : null;
  }

  return <> {children} </>;
}
