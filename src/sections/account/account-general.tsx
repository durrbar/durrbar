import * as Yup from 'yup';
import { useCallback, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { InputAdornment, LinearProgress, MenuItem } from '@mui/material';
// locales
import { useLocales } from 'src/locales';
// hooks
import { useAuthContext } from 'src/auth/hooks';
// utils
import { fData } from 'src/utils/format-number';
import { axiosInstanceB as axios } from 'src/utils/axios';
// components
import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField, RHFUploadAvatar, RHFSelect } from 'src/components/hook-form';
//
import imageCompression from 'browser-image-compression';
import md5 from 'md5';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function AccountGeneral() {
  const { enqueueSnackbar } = useSnackbar();

  const { user } = useAuthContext();

  const locales = useLocales();

  const [progress, setProgress] = useState<number>();

  const UpdateUserSchema = Yup.object().shape({
    photo: Yup.mixed<any>().nullable(),
    firstName: Yup.string().required('First Name is required'),
    lastName: Yup.string().required('Last Name is required'),
    displayName: Yup.string().required('Display Name is required'),
    userName: Yup.string(),
    birthdate: Yup.mixed<any>().nullable().required('Birth Date date is required'),
    gender: Yup.string().required('Gender is required'),
    website: Yup.string(),
    locale: Yup.string(),
    email: Yup.string().required('Email is required').email('Email must be a valid email address'),
    phoneNumber: Yup.string().required('Phone number is required'),
    address: Yup.string().required('Address is required'),
  });

  // const userBDFull = convertDateFull(user?.attributes?.birthdate) as any;

  const defaultValues = {
    photo: user?.photo_url || null,
    firstName: user?.attributes?.given_name || '',
    lastName: user?.attributes?.family_name || '',
    displayName: user?.displayName || '',
    userName: user?.attributes?.preferred_username || '',
    birthdate: (convertDateFull(user?.attributes?.birthdate) as any) || '',
    gender: user?.attributes?.gender || '',
    website: user?.attributes?.website || '',
    locale: user?.attributes?.locale || '',
    email: user?.attributes?.email || '',
    phoneNumber: user?.attributes?.phone_number || '',
    address: user?.attributes?.address || '',
  };

  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(UpdateUserSchema),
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

  const options = {
    maxSizeMB: 0.1,
    maxWidthOrHeight: 500,
    useWebWorker: true,
  };

  const handleDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      if (file) {
        try {
          const compressedFile = await imageCompression(file, options);

          const photo = new File([compressedFile], compressedFile.name, {
            type: compressedFile.type,
          });

          // create a new FormData object and append the file to it
          const formData = new FormData();
          formData.append('photo', photo);

          const res = await axios.post('api/v1/user/photo', formData, {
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
                  {!!progress && progress > 0 && (
                    <LinearProgress sx={{ my: 1, mx: 3 }} variant="determinate" value={progress} />
                  )}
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

export function convertDateSort(str: Date) {
  var date = new Date(str),
    mnth = ('0' + (date.getMonth() + 1)).slice(-2),
    day = ('0' + date.getDate()).slice(-2);
  return [date.getFullYear(), mnth, day].join('/');
}

export function convertDateFull(str: Date) {
  var date = new Date(str);
  return date;
}
