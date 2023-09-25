import * as Yup from 'yup';
import { useCallback, useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import FormHelperText from '@mui/material/FormHelperText';
import Dialog, { DialogProps } from '@mui/material/Dialog';
// types
// components
import FormProvider, { RHFTextField } from 'src/components/hook-form';
//
import { API } from "aws-amplify";
import { createReview, updateReview } from 'src/graphql/mutations';
import { GRAPHQL_AUTH_MODE } from '@aws-amplify/auth';
import { CreateProductMutation, CreateReviewInput, UpdateReviewInput } from 'src/API';
import { IProductReview } from 'src/types/product';

// ----------------------------------------------------------------------

interface Props extends DialogProps {
  onClose: VoidFunction;
  currentReview?: {
    id: string,
    rating: number,
    comment: string,
    attachments?: string[],
  };
  productID?: string;
}

export default function ProductReviewNewEditForm({ onClose, currentReview, productID, ...other }: Props) {
  const ReviewSchema = Yup.object().shape({
    rating: Yup.number().min(1, 'Rating must be greater than or equal to 1'),
    comment: Yup.string().required('Review is required'),
  });

  const defaultValues = useMemo(
    () => ({
      rating: currentReview?.rating || 0,
      comment: currentReview?.comment || '',
      productID: productID,
    }),
    [productID, currentReview]
  );

  const methods = useForm({
    resolver: yupResolver(ReviewSchema),
    defaultValues,
  });

  const {
    reset,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onCreate = useCallback(async (data: IProductReview) => {
    const createInput: CreateReviewInput = {
      rating: data.rating,
      comment: data.comment,
      isPurchased: false,
      attachments: [],
      productID: productID as string,

    }
    console.log('createInput', createInput)
    const response = await API.graphql({
      authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
      query: createReview,
      variables: {
        input: createInput
      }
    }) as { data: CreateProductMutation, error: any[] };
    console.log('onCreate', response)
  }, [productID]);

  const onUpdate = useCallback(async (data: IProductReview) => {
    const updateInput: UpdateReviewInput = {
      id: currentReview?.id as string,
      rating: data.rating,
      comment: data.comment,
      isPurchased: false,
      attachments: currentReview?.attachments,
      productID: productID as string,

    }
    await API.graphql({
      authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
      query: updateReview,
      variables: {
        input: updateInput
      }
    });
  }, [currentReview, productID]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      currentReview ? await onUpdate(data as IProductReview) : await onCreate(data as IProductReview);

      reset();
      onClose();
    } catch (error) {
      console.error(error);
    }
  });

  const onCancel = useCallback(() => {
    onClose();
    reset();
  }, [onClose, reset]);

  return (
    <Dialog onClose={onClose} {...other}>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <DialogTitle> {currentReview ? `Add` : `Edit`} Review </DialogTitle>

        <DialogContent>
          <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={1.5}>
            <Typography variant="body2">Your review about this product:</Typography>

            <Controller
              name="rating"
              control={control}
              render={({ field }) => (
                <Rating
                  {...field}
                  size="small"
                  value={Number(field.value)}
                  onChange={(event, newValue) => {
                    field.onChange(newValue as number);
                  }}
                />
              )}
            />
          </Stack>

          {!!errors.rating && <FormHelperText error> {errors.rating?.message}</FormHelperText>}

          <RHFTextField name="comment" label="Review *" multiline rows={3} sx={{ mt: 3 }} />
        </DialogContent>

        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onCancel}>
            Cancel
          </Button>

          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            {currentReview ? `Update` : `Post`}
          </LoadingButton>
        </DialogActions>
      </FormProvider>
    </Dialog>
  );
}
