'use client';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { PasswordIcon } from 'src/assets/icons';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
import { forgotPassword } from 'src/auth/context';

// ----------------------------------------------------------------------

export default function ForgotPasswordView() {
  const { checkUserSession } = useAuthContext();

  const router = useRouter();

  const ForgotPasswordSchema = zod.object({
    email: zod
      .string()
      .min(1, { message: 'Email is required!' })
      .email({ message: 'Email must be a valid email address!' }),
  });

  const defaultValues = {
    email: '',
  };

  const methods = useForm({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      await forgotPassword?.(data.email);
      await checkUserSession?.();

      const searchParams = new URLSearchParams({ email: data.email }).toString();

      const href = `${paths.auth.newPassword}?${searchParams}`;
      router.push(href);
    } catch (error) {
      toast.error(typeof error === 'string' ? error : error.message);
    }
  });

  const renderForm = (
    <Stack spacing={3} alignItems="center">
      <Field.Text name="email" label="Email address" />

      <LoadingButton
        fullWidth
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
      >
        Send Request
      </LoadingButton>
    </Stack>
  );

  return (
    <Stack sx={{ textAlign: 'center' }}>
      <PasswordIcon sx={{ height: 96 }} />

      <Typography variant="h4">Forgot your password?</Typography>

      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2, mb: 5 }}>
        {`Please enter the email address associated with your account and we'll email you a link to reset your password.`}
      </Typography>

      <Form methods={methods} onSubmit={onSubmit}>
        {renderForm}
      </Form>

      <Link
        component={RouterLink}
        href={paths.auth.login}
        color="inherit"
        variant="subtitle2"
        sx={{
          mt: 3,
          gap: 1,
          mx: 'auto',
          alignItems: 'center',
          display: 'inline-flex',
        }}
      >
        <Iconify width={16} icon="solar:alt-arrow-left-outline" />
        Return to sign in
      </Link>
    </Stack>
  );
}
