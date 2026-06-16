import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';

import { endpoints } from 'src/utils/axios-old';

import { createComment } from 'src/actions/comment';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Form, RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

type Props = {
  type: string;
  id: string;
};

export function CommentForm({ type, id }: Props) {
  const commentEndpoint = endpoints.comment(type, id);

  const CommentSchema = zod.object({
    content: zod.string().min(1, { message: 'Comment is required' }),
  });

  const defaultValues = {
    content: '',
  };

  const methods = useForm({
    resolver: zodResolver(CommentSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      toast.promise(createComment(commentEndpoint, commentEndpoint, data), {
        loading: 'Loading...',
        success: () => `Loading success!`,
        error: (err) => err?.message || 'Something went wrong',
        closeButton: false,
      });

      reset();
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={3}>
        <RHFTextField
          name="content"
          hiddenLabel
          placeholder="Write some of your comments..."
          multiline
          rows={4}
        />

        <Stack direction="row" alignItems="center">
          <Stack direction="row" alignItems="center" flexGrow={1}>
            <IconButton>
              <Iconify icon="solar:gallery-add-bold" />
            </IconButton>

            <IconButton>
              <Iconify icon="eva:attach-2-fill" />
            </IconButton>

            <IconButton>
              <Iconify icon="eva:smiling-face-fill" />
            </IconButton>
          </Stack>

          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            comment
          </LoadingButton>
        </Stack>
      </Stack>
    </Form>
  );
}
