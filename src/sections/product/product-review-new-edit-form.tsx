import type { DialogProps } from '@mui/material/Dialog';
// import type { IProductReview } from 'src/types/product';

import { z as zod } from 'zod';
import { useMemo, useCallback } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import FormHelperText from '@mui/material/FormHelperText';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

interface Props extends DialogProps {
  onClose: VoidFunction;
  currentReview?: {
    id: string;
    rating: number;
    comment: string;
    attachments?: string[];
  };
  productID?: string;
}

export default function ProductReviewNewEditForm({
  onClose,
  currentReview,
  productID,
  ...other
}: Props) {
  const ReviewSchema = zod.object({
    rating: zod.number().min(1, 'Rating must be greater than or equal to 1'),
    comment: zod.string().min(1, { message: 'Review is required' }),
  });

  const defaultValues = useMemo(
    () => ({
      rating: currentReview?.rating || 0,
      comment: currentReview?.comment || '',
      productID,
    }),
    [productID, currentReview]
  );

  const methods = useForm({
    resolver: zodResolver(ReviewSchema),
    defaultValues,
  });

  const {
    reset,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  // const onCreate = useCallback(async (data: IProductReview) => {
  //   console.log('onCreate', data);
  // }, []);

  // const onUpdate = useCallback(async (data: IProductReview) => {
  //   console.log('onUpdate', data);
  // }, []);

  const onSubmit = handleSubmit(async (data) => {
    try {
      // currentReview
      //   ? await onUpdate(data as IProductReview)
      //   : await onCreate(data as IProductReview);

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
