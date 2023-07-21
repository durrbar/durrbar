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
import { LinearProgress, MenuItem } from '@mui/material';
// hooks
import { useAuthContext } from 'src/auth/hooks';
// utils
import { fData } from 'src/utils/format-number';
// components
import { useSnackbar } from 'src/components/snackbar';
import FormProvider, {
  RHFTextField,
  RHFUploadAvatar,
  RHFSelect,
} from 'src/components/hook-form';
//
import { Auth, Storage } from 'aws-amplify';
import imageCompression from 'browser-image-compression';

// ----------------------------------------------------------------------


export default function AccountGeneral() {
  const { enqueueSnackbar } = useSnackbar();

  const { user } = useAuthContext();

  const [progress, setProgress] = useState<number>();

  const UpdateUserSchema = Yup.object().shape({
    photoURL: Yup.mixed<any>().nullable(),
    firstName: Yup.string().required('First Name is required'),
    lastName: Yup.string().required('Last Name is required'),
    displayName: Yup.string().required('Display Name is required'),
    birthdate: Yup.mixed<any>().nullable().required('Birth Date date is required'),
    gender: Yup.string().required('Gender is required'),
    website: Yup.string(),
    email: Yup.string().required('Email is required').email('Email must be a valid email address'),
    phoneNumber: Yup.string().required('Phone number is required'),
    address: Yup.string().required('Address is required'),
  });

  // const userBDFull = convertDateFull(user?.attributes?.birthdate) as any;

  const defaultValues = {
    photoURL: user?.photoURL || null,
    firstName: user?.attributes?.given_name || '',
    lastName: user?.attributes?.family_name || '',
    displayName: user?.displayName || '',
    birthdate: convertDateFull(user?.attributes?.birthdate) as any || '',
    gender: user?.attributes?.gender || '',
    website: user?.attributes?.website || '',
    email: user?.attributes?.email || '',
    phoneNumber: user?.attributes?.phone_number || '',
    address: user?.attributes?.address || '',
  };

  const methods = useForm({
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
      const user = await Auth.currentAuthenticatedUser();

      await Auth.updateUserAttributes(user, {
        'address': data.address,
        'birthdate': convertDateSort(data.birthdate),
        'email': data.email,
        'family_name': data.lastName,
        'gender': data.gender,
        'given_name': data.firstName,
        'name': data.displayName,
        'phone_number': data.phoneNumber,
        'website': data.website,
      });

      enqueueSnackbar('Update success!');
    } catch (error) {
      console.error(error);
    }
  });

  const options = {
    maxSizeMB: 0.1,
    maxWidthOrHeight: 500,
    useWebWorker: true,
  }

  const handleDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      if (file) {
        try {
            const compressedFile = await imageCompression(file, options);
            
            const photoUpload = await Storage.put('user/'+Date.now()+compressedFile.name, compressedFile, {
              level: "public",
              contentType: file.type,
              completeCallback: (event) => {
                  console.log(`Successfully uploaded ${event.key}`);
              },
              progressCallback: (progress) => {
                  setProgress((progress.loaded/progress.total)*100);
                  if (progress.loaded === progress.total) {
                    setTimeout(() => {
                      setProgress(0)
                    }, 2000)
                  }
              },
              errorCallback: (err) => {
                  console.error('Unexpected error while uploading', err);
              }
            });
            
            const newFile = Object.assign(compressedFile, {
              preview: URL.createObjectURL(compressedFile),
              uploadKey: photoUpload.key,
            });
            
            setValue('photoURL', newFile, { shouldValidate: true });

            const user = await Auth.currentAuthenticatedUser();

            if (user.attributes.picture) {
              await Storage.remove(user.attributes.picture)
            }
            await Auth.updateUserAttributes(user, {
              'picture': photoUpload.key
            })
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
              name="photoURL"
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
                {!!progress && progress > 0 && (<LinearProgress sx={{ my: 1, mx: 3 }} variant="determinate" value={progress} />)}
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
              <RHFSelect name="gender" label="Gender" >
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </RHFSelect>
              <RHFTextField name="website" label="Website" />
              <RHFTextField name="email" label="Email Address" />
              <RHFTextField name="phoneNumber" label="Phone Number" />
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
    mnth = ("0" + (date.getMonth() + 1)).slice(-2),
    day = ("0" + date.getDate()).slice(-2);
  return [date.getFullYear(), mnth, day].join("/");
}

export function convertDateFull(str: Date) {
  var date = new Date(str);
  return date;
}