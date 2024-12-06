import type { IProductReview } from 'src/types/product';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import Avatar from '@mui/material/Avatar';
// import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';

import { useBoolean } from 'src/hooks/use-boolean';

import { fDateTime } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';

// import { useAuthContext } from 'src/auth/hooks';

import { ProductReviewNewEditForm } from './product-review-new-edit-form';

// ----------------------------------------------------------------------

type Props = {
  review: IProductReview;
};

export function ProductReviewItem({ review }: Props) {
  const editReview = useBoolean();

  const { avatarUrl, name, rating, comment, postedAt, attachments, isPurchased } = review;

  // const { user } = useAuthContext();

  // const renderButton = (
  //   <Stack
  //     spacing={2}
  //     alignItems="center"
  //     justifyContent={{ xs: 'start', md: 'center' }}
  //     direction={{
  //       xs: 'row',
  //       md: 'column',
  //     }}
  //     sx={{
  //       mx: { md: 5 },
  //       width: { md: 240 },
  //       minWidth: { md: 200 },
  //       maxWidth: { md: 240 },
  //       textAlign: { md: 'center' },
  //     }}
  //   >
  //     <Button
  //       variant="soft"
  //       color="warning"
  //       onClick={editReview.onTrue}
  //       startIcon={<Iconify icon="solar:pen-bold" />}
  //     >
  //       Edit your review
  //     </Button>

  //     <Button
  //       variant="soft"
  //       color="error"
  //       onClick={editReview.onTrue}
  //       startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
  //     >
  //       Delete your review
  //     </Button>
  //   </Stack>
  // );

  const renderInfo = (
    <Stack
      spacing={2}
      alignItems="center"
      direction={{
        xs: 'row',
        md: 'column',
      }}
      sx={{
        mx: { md: 5 },
        width: { md: 240 },
        minWidth: { md: 200 },
        maxWidth: { md: 240 },
        textAlign: { md: 'center' },
      }}
    >
      <Avatar
        src={avatarUrl}
        sx={{
          width: { xs: 48, md: 64 },
          height: { xs: 48, md: 64 },
        }}
      />

      <ListItemText
        primary={name}
        secondary={fDateTime(postedAt)}
        primaryTypographyProps={{ noWrap: true, typography: 'subtitle2', mb: 0.5 }}
        secondaryTypographyProps={{ noWrap: true, typography: 'caption', component: 'span' }}
      />
    </Stack>
  );

  const renderContent = (
    <Stack spacing={1} flexGrow={1}>
      <Rating size="small" value={rating} precision={0.1} readOnly />

      {isPurchased && (
        <Stack
          direction="row"
          alignItems="center"
          sx={{
            color: 'success.main',
            typography: 'caption',
          }}
        >
          <Iconify icon="ic:round-verified" width={16} sx={{ mr: 0.5 }} />
          Verified purchase
        </Stack>
      )}

      <Typography variant="body2">{comment}</Typography>

      {!!attachments?.length && (
        <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ pt: 1 }}>
          {attachments.map((attachment) => (
            <Box
              component="img"
              key={attachment}
              alt={attachment}
              src={attachment}
              sx={{ width: 64, height: 64, borderRadius: 1.5 }}
            />
          ))}
        </Stack>
      )}

      <Stack direction="row" spacing={2} sx={{ pt: 1.5 }}>
        <Stack direction="row" alignItems="center" sx={{ typography: 'caption' }}>
          <Iconify icon="solar:like-outline" width={16} sx={{ mr: 0.5 }} />
          123
        </Stack>

        <Stack direction="row" alignItems="center" sx={{ typography: 'caption' }}>
          <Iconify icon="solar:dislike-outline" width={16} sx={{ mr: 0.5 }} />
          34
        </Stack>
      </Stack>
    </Stack>
  );

  return (
    <>
      <Stack
        spacing={2}
        direction={{
          xs: 'column',
          md: 'row',
        }}
        sx={{ mt: 5, px: { xs: 2.5, md: 0 } }}
      >
        {renderInfo}

        {renderContent}

        {/* {!!user && userID === user.id && renderButton} */}
      </Stack>

      <ProductReviewNewEditForm
        currentReview={review}
        open={editReview.value}
        onClose={editReview.onFalse}
      />
    </>
  );
}
