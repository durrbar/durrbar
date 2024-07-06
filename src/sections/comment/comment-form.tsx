import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';

import { useParams } from 'src/routes/hooks';

import { endpoints } from 'src/utils/axios-old';

import { createComment } from 'src/actions/comment';

import { Iconify } from 'src/components/iconify';
import { Form, RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export function CommentForm() {
  const params = useParams();

  const { id } = params;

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

  const url = endpoints.post.details.concat('/', `${id}`).concat('/comments');

  const onSubmit = handleSubmit(async (data) => {
    try {
      createComment(url, url, data);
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
