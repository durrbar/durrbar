import type { IProductReview } from 'src/types/product';

import { useState } from 'react';

import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Box, InputAdornment } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { fDate } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';

import { ProductReviewNewEditForm } from 'src/sections/product/product-review-new-edit-form';

// import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

const AVATAR_SIZE = 64;

const WIDTH = `calc(100% - ${AVATAR_SIZE + 20}px)`;

type IProps = Partial<IProductReview>;

interface Props extends IProps {
  tagUser?: string;
  hasReply?: boolean;
}

export function ReviewItem({
  id,
  name,
  rating,
  tagUser,
  comment,
  hasReply,
  postedAt,
  avatarUrl,
  helpful = 0,
  attachments = [],
  isPurchased = false,
}: Props) {
  const editReview = useBoolean();

  // const { user } = useAuthContext();

  const openReply = useBoolean();

  const helpfulClicked = useBoolean();

  const [reply, setReply] = useState<string>('');

  // const renderButton = (
  //   <Stack spacing={0.5} direction="row">
  //     <IconButton size="small" color="warning" onClick={editReview.onTrue}>
  //       <Iconify icon="solar:pen-bold" />
  //     </IconButton>

  //     <IconButton size="small" color="error" onClick={editReview.onTrue}>
  //       <Iconify icon="solar:trash-bin-trash-bold" />
  //     </IconButton>
  //   </Stack>
  // );

  return (
    <>
      <Stack
        direction="row"
        sx={{
          py: 3,
          alignItems: 'flex-start',
          ...(hasReply && {
            ml: 'auto',
            width: WIDTH,
          }),
        }}
      >
        <Avatar
          alt={name}
          src={avatarUrl}
          sx={{ width: AVATAR_SIZE, height: AVATAR_SIZE, mr: 2.5 }}
        />

        <Stack sx={{ width: 1 }}>
          <Stack
            spacing={1}
            alignItems={{ sm: 'center' }}
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent={{ sm: 'space-between' }}
          >
            <Stack direction="row" spacing={0.5}>
              <Typography variant="subtitle2">{name}</Typography>
              {isPurchased && (
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{
                    color: 'primary.main',
                    typography: 'caption',
                  }}
                >
                  <Tooltip title="Verified purchase" arrow placement='right'>
                    <Iconify icon="ic:round-verified" aria-label='Verified purchase' width={16} />
                  </Tooltip>
                </Stack>
              )}
            </Stack>

            {!hasReply && <Rating size="small" value={rating} precision={0.5} readOnly />}
          </Stack>

          {postedAt && (
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                mt: { xs: 1, sm: 0.5 },
                color: 'text.disabled',
              }}
            >
              {fDate(postedAt)}
            </Typography>
          )}

          <Typography variant="body2">
            {tagUser && <strong>{`@${tagUser} `}</strong>}
            {comment}
          </Typography>

          {!!attachments?.length && (
            <Stack direction="row" flexWrap="wrap" spacing={1} sx={{ py: 1 }}>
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

          {/* {!!user && userID === user.id && (
            <Stack
              spacing={1}
              direction={{ xs: 'column', sm: 'row' }}
              alignItems={{ sm: 'center' }}
            >
              <Typography variant="subtitle2">Want to edit or delete your review?</Typography>

              {renderButton}
            </Stack>
          )} */}

          {!hasReply && (
            <Stack
              spacing={1}
              direction={{ xs: 'column', sm: 'row' }}
              alignItems={{ sm: 'center' }}
            >
              <Typography variant="subtitle2">Was this review helpful?</Typography>

              <Stack direction="row" alignItems="center" spacing={1}>
                <Button
                  size="small"
                  color={helpfulClicked.value ? 'primary' : 'inherit'}
                  onClick={helpfulClicked.onToggle}
                  startIcon={<Iconify icon="carbon:thumbs-up" />}
                >
                  Helpful ({helpful})
                </Button>

                <Button
                  size="small"
                  color="error"
                  startIcon={
                    <Iconify
                      icon="carbon:thumbs-up"
                      sx={{
                        transform: 'scale(-1, -1)',
                      }}
                    />
                  }
                >
                  No
                </Button>

                <Box
                  sx={{
                    width: 4,
                    height: 4,
                    bgcolor: 'text.disabled',
                    borderRadius: '50%',
                  }}
                />

                <Button
                  size="small"
                  color={openReply.value ? 'primary' : 'inherit'}
                  onClick={openReply.onToggle}
                >
                  Reply
                </Button>
              </Stack>
            </Stack>
          )}

          {!hasReply && openReply.value && (
            <TextField
              fullWidth
              hiddenLabel
              placeholder="Write comment..."
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Button variant="outlined" color="primary">
                      Reply
                    </Button>
                  </InputAdornment>
                ),
                sx: { height: 48 },
              }}
              sx={{ mt: 3 }}
              value={reply}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setReply(event.target.value);
              }}
            />
          )}
        </Stack>
      </Stack>

      <Divider sx={{ ml: 'auto', width: WIDTH }} />

      <ProductReviewNewEditForm
        currentReview={{
          id: id as string,
          rating: rating as number,
          comment: comment as string,
          attachments,
        }}
        open={editReview.value}
        onClose={editReview.onFalse}
      />
    </>
  );
}
