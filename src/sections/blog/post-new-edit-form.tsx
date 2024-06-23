/* eslint-disable @typescript-eslint/no-unused-expressions */
import type { IPostItem } from 'src/types/blog';
import type { CustomFile } from 'src/components/upload';

import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useEffect, useCallback } from 'react';
import imageCompression from 'browser-image-compression';

import Chip from '@mui/material/Chip';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Switch from '@mui/material/Switch';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import FormControlLabel from '@mui/material/FormControlLabel';

import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';
import { useResponsive } from 'src/hooks/use-responsive';

import axios, { endpoints } from 'src/utils/axios';

import { useGetTags } from 'src/api/tag';
import { createPost, updatePost } from 'src/api/blog';

import { useSnackbar } from 'src/components/snackbar';
import { schemaHelper } from 'src/components/hook-form/schema-helper';
import FormProvider, {
  RHFEditor,
  RHFUpload,
  RHFTextField,
  RHFAutocomplete,
} from 'src/components/hook-form';

import PostDetailsPreview from './post-details-preview';

// ----------------------------------------------------------------------

type Props = {
  currentPost?: IPostItem;
};

export default function PostNewEditForm({ currentPost }: Props) {
  const router = useRouter();

  const { tags: newTags } = useGetTags(`${endpoints.tag.dashboard}`);

  const tags = newTags.map((option) => option.name.en);

  const mdUp = useResponsive('up', 'md');

  const { enqueueSnackbar } = useSnackbar();

  const preview = useBoolean();

  const NewBlogSchema = zod.object({
    title: zod.string().min(1, { message: 'Title is required!' }),
    description: zod.string().min(1, { message: 'Description is required!' }),
    content: schemaHelper.editor().min(100, { message: 'Content must be at least 100 characters' }),
    cover_url: schemaHelper.file({ message: { required_error: 'Cover is required!' } }),
    tags: zod.string().array().min(2, { message: 'Must have at least 2 items!' }),
    meta_keywords: zod.string().array().nonempty({ message: 'Meta keywords is required!' }),
    duration: zod.string().min(1, { message: 'Duration is required' }),
    publish: zod.string().min(1),
    meta_title: zod.string().min(1),
    meta_description: zod.string(),
  });

  const defaultValues = useMemo(
    () => ({
      title: currentPost?.title || '',
      description: currentPost?.description || '',
      content: currentPost?.content || '',
      cover_url: currentPost?.cover?.url || null,
      tags: (currentPost && currentPost?.tags?.map((option) => option.name.en)) || [],
      meta_keywords:
        (currentPost && (JSON.parse(currentPost?.meta_keywords as string) as string[])) || [],
      meta_title: currentPost?.meta_title || '',
      publish: currentPost?.publish || '',
      meta_description: currentPost?.meta_description || '',
      duration: currentPost?.duration || '',
    }),

    [currentPost]
  );

  const methods = useForm({
    resolver: zodResolver(NewBlogSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting, isValid },
  } = methods;

  const values = watch();

  useEffect(() => {
    if (currentPost) {
      reset(defaultValues);
    }
  }, [currentPost, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      currentPost
        ? await updatePost(data as unknown as Partial<IPostItem>, currentPost?.id)
        : await createPost(data as unknown as IPostItem);
      reset();
      preview.onFalse();
      enqueueSnackbar(currentPost ? 'Update success!' : 'Create success!');
      // router.push(paths.dashboard.post.root);
      router.back();
      // console.info('DATA', data);
    } catch (error) {
      console.error(error?.data?.message);
    }
  });

  const handleDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      const options = {
        maxSizeMB: 0.2,
        maxWidthOrHeight: 1080,
        useWebWorker: true,
      };

      if (file) {
        const compressedFile = await imageCompression(file, options);

        const photo = new File([compressedFile], compressedFile.name, {
          type: compressedFile.type,
        });

        // create a new FormData object and append the file to it
        const formData = new FormData();
        formData.append('photo', photo);

        const res = await axios.post('api/v1/dashboard/posts/image', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        const newFile = Object.assign(compressedFile, {
          preview: URL.createObjectURL(compressedFile),
          uploadKey: res?.data?.path,
        });

        setValue('cover_url', newFile?.preview, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleRemoveFile = useCallback(() => {
    setValue('cover_url', null);
  }, [setValue]);

  const renderDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Details
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Title, short description, image...
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <RHFTextField name="title" label="Post Title" />

            <RHFTextField name="description" label="Description" multiline rows={3} />

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Content</Typography>
              <RHFEditor simple name="content" />
            </Stack>

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Cover</Typography>
              <RHFUpload
                name="cover_url"
                maxSize={3145728}
                onDrop={handleDrop}
                onDelete={handleRemoveFile}
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderProperties = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Properties
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Additional functions and attributes...
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Properties" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <RHFTextField name="duration" label="Duration" />

            <RHFAutocomplete
              name="tags"
              label="Tags"
              placeholder="+ Tags"
              multiple
              freeSolo
              options={tags?.map((option) => option)}
              getOptionLabel={(option) => option}
              renderOption={(props, option) => (
                <li {...props} key={option}>
                  {option}
                </li>
              )}
              renderTags={(selected, getTagProps) =>
                selected.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option}
                    label={option}
                    size="small"
                    color="info"
                    variant="soft"
                  />
                ))
              }
            />

            <RHFTextField name="meta_title" label="Meta title" />

            <RHFTextField
              name="meta_description"
              label="Meta description"
              fullWidth
              multiline
              rows={3}
            />

            <RHFAutocomplete
              name="meta_keywords"
              label="Meta keywords"
              placeholder="+ Keywords"
              multiple
              freeSolo
              disableCloseOnSelect
              options={tags?.map((option) => option)}
              getOptionLabel={(option) => option}
              renderOption={(props, option) => (
                <li {...props} key={option}>
                  {option}
                </li>
              )}
              renderTags={(selected, getTagProps) =>
                selected.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option}
                    label={option}
                    size="small"
                    color="info"
                    variant="soft"
                  />
                ))
              }
            />
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderActions = (
    <>
      {mdUp && <Grid md={4} />}
      <Grid xs={12} md={8} sx={{ display: 'flex', alignItems: 'center' }}>
        <FormControlLabel
          control={
            <Switch
              checked={values.publish === 'published'}
              onChange={(event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => {
                checked ? setValue('publish', 'published') : setValue('publish', 'draft');
              }}
            />
          }
          label="Publish"
          sx={{ flexGrow: 1, pl: 3 }}
        />

        <Button color="inherit" variant="outlined" size="large" onClick={preview.onTrue}>
          Preview
        </Button>

        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting}
          sx={{ ml: 2 }}
        >
          {!currentPost ? 'Create Post' : 'Save Changes'}
        </LoadingButton>
      </Grid>
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        {renderDetails}

        {renderProperties}

        {renderActions}
      </Grid>

      <PostDetailsPreview
        title={values.title}
        content={values.content}
        description={values.description}
        coverUrl={
          typeof values.cover_url === 'string'
            ? values.cover_url
            : `${(values.cover_url as unknown as CustomFile)?.preview}`
        }
        //
        open={preview.value}
        isValid={isValid}
        isSubmitting={isSubmitting}
        onClose={preview.onFalse}
        onSubmit={onSubmit}
      />
    </FormProvider>
  );
}
