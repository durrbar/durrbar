import { z as zod } from 'zod';
import { useCallback } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import imageCompression from 'browser-image-compression';
// eslint-disable-next-line import/no-extraneous-dependencies
import { isValidPhoneNumber } from 'react-phone-number-input/input';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import { MenuItem, InputAdornment } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import axios from 'src/utils/axios';
// utils
import { fData } from 'src/utils/format-number';
import { fFullDateTime } from 'src/utils/format-time';

// locales
import { useLocales } from 'src/locales';

import Iconify from 'src/components/iconify';
// components
import { useSnackbar } from 'src/components/snackbar';
import { schemaHelper } from 'src/components/hook-form/schema-helper';
import FormProvider, { RHFSelect, RHFTextField, RHFUploadAvatar } from 'src/components/hook-form';

// hooks
import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

export default function AccountGeneral() {
  const { enqueueSnackbar } = useSnackbar();

  const { user } = useAuthContext();

  const locales = useLocales();

  // const [progress, setProgress] = useState<number>();

  const UpdateUserSchema = zod.object({
    // photo: zod.mixed<any>().nullable(),
    firstName: zod.string().min(1, { message: 'First Name is required!' }),
    lastName: zod.string().min(1, { message: 'Last Name is required!' }),
    displayName: zod.string().min(1, { message: 'Display Name is required!' }),
    userName: zod.string(),
    // birthdate: zod.mixed<any>().nullable().required('Birth Date date is required'),
    gender: zod.string().min(1, { message: 'Gender is required' }),
    website: zod.string(),
    locale: zod.string(),
    email: zod
      .string()
      .min(1, { message: 'Email is required!' })
      .email({ message: 'Email must be a valid email address!' }),
    phoneNumber: schemaHelper.phoneNumber({ isValidPhoneNumber }),
    address: zod.string().min(1, { message: 'Address is required!' }),
  });

  const defaultValues = {
    photo: user?.photo_url || null,
    firstName: user?.attributes?.given_name || '',
    lastName: user?.attributes?.family_name || '',
    displayName: user?.displayName || '',
    userName: user?.attributes?.preferred_username || '',
    birthdate: (fFullDateTime(user?.attributes?.birthdate) as any) || '',
    gender: user?.attributes?.gender || '',
    website: user?.attributes?.website || '',
    locale: user?.attributes?.locale || '',
    email: user?.attributes?.email || '',
    phoneNumber: user?.attributes?.phone_number || '',
    address: user?.attributes?.address || '',
  };

  const methods = useForm({
    resolver: zodResolver(UpdateUserSchema),
    defaultValues,
  });

  const {
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      const isUserLocale = Boolean(data?.locale);

      await axios.post('/api/user');

      if (isUserLocale) {
        locales.onChangeLang(data.locale);
      }

      enqueueSnackbar('Update success!');
    } catch (error) {
      console.error(error);
    }
  });

  const handleDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      const options = {
        maxSizeMB: 0.1,
        maxWidthOrHeight: 500,
        useWebWorker: true,
      };

      if (file) {
        try {
          const compressedFile = await imageCompression(file, options);

          const photo = new File([compressedFile], compressedFile.name, {
            type: compressedFile.type,
          });

          // create a new FormData object and append the file to it
          const formData = new FormData();
          formData.append('photo', photo);

          const res = await axios.post('api/v1/user/profile-photo', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });

          console.log('res', res);

          const newFile = Object.assign(compressedFile, {
            preview: URL.createObjectURL(compressedFile),
            uploadKey: res?.data?.path,
          });

          setValue('photo', newFile, { shouldValidate: true });
          enqueueSnackbar('Upload success!');
        } catch (error) {
          console.error(error);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setValue]
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Card sx={{ py: 10, px: 3, textAlign: 'center' }}>
            <RHFUploadAvatar
              name="photo"
              maxSize={3145728}
              onDrop={handleDrop}
              helperText={
                <div>
                  <Typography
                    variant="caption"
                    sx={{
                      mt: 3,
                      mx: 'auto',
                      display: 'block',
                      textAlign: 'center',
                      color: 'text.disabled',
                    }}
                  >
                    Allowed *.jpeg, *.jpg, *.png, *.gif
                    <br /> max size of {fData(3145728)}
                  </Typography>
                  {/* {!!progress && progress > 0 && (
                    <LinearProgress sx={{ my: 1, mx: 3 }} variant="determinate" value={progress} />
                  )} */}
                </div>
              }
            />
          </Card>
        </Grid>

        <Grid xs={12} md={8}>
          <Card sx={{ p: 3 }}>
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
              }}
            >
              <RHFTextField name="firstName" label="First Name" />
              <RHFTextField name="lastName" label="Last Name" />
              <RHFTextField name="displayName" label="Display Name" />
              <RHFTextField
                name="userName"
                label="Username"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Iconify icon="fontisto:at" />
                    </InputAdornment>
                  ),
                }}
              />
              <Controller
                name="birthdate"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <DatePicker
                    {...field}
                    label="Birth Date"
                    format="MM/dd/yyyy"
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: !!error,
                        helperText: error?.message,
                      },
                    }}
                  />
                )}
              />
              <RHFSelect name="gender" label="Gender">
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </RHFSelect>
              <RHFTextField name="email" label="Email Address" />
              <RHFTextField name="phoneNumber" label="Phone Number" />
              <RHFTextField name="website" label="Website" />
              <RHFSelect name="locale" label="Language">
                {locales.allLangs.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </RHFSelect>
            </Box>

            <Stack spacing={3} alignItems="flex-end" sx={{ mt: 3 }}>
              <RHFTextField name="address" multiline rows={4} label="Address" />

              <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
                Save Changes
              </LoadingButton>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </FormProvider>
  );
}
