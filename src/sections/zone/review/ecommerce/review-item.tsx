import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Divider from '@mui/material/Divider';

import Iconify from 'src/components/iconify';
import { fDate } from 'src/utils/format-time';
import { IReviewItemProp } from 'src/types/review';
import { useAuthContext } from 'src/auth/hooks';
import { useBoolean } from 'src/hooks/use-boolean';
import ProductReviewNewEditForm from 'src/sections/product/product-review-new-edit-form';
import { Box, IconButton, InputAdornment } from '@mui/material';
import { useCallback, useState } from 'react';
import { API } from 'aws-amplify';
import { createReviewReplyComment } from 'src/graphql/mutations';
import { GRAPHQL_AUTH_MODE } from '@aws-amplify/auth';
import { set } from 'lodash';

// ----------------------------------------------------------------------

const AVATAR_SIZE = 64;

const WIDTH = `calc(100% - ${AVATAR_SIZE + 20}px)`;

type IProps = Partial<IReviewItemProp>;

interface Props extends IProps {
  tagUser?: string;
  hasReply?: boolean;
}

export default function ReviewItem({
  id,
  name,
  userID,
  rating,
  tagUser,
  comment,
  hasReply,
  createdAt,
  avatarUrl,
  helpful = 0,
  attachments = [],
  isPurchased = false,
}: Props) {
  const editReview = useBoolean();

  const { user } = useAuthContext();

  const openReply = useBoolean();

  const helpfulClicked = useBoolean();

  const [reply, setReply] = useState<string>('');

  const onSubmit = useCallback(async () => {
    const newReviewReplyComment = await API.graphql({
      query: createReviewReplyComment,
      authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
      variables: {
        input: {
          
          "comment": reply,
          "tagUser": "Kid",
          "reviewID": "fc1b7cf2-1437-44e7-aab4-65ff8b1ff823",
        }
      }
    });

    setReply('')

    console.log('reply', newReviewReplyComment)
  }, [reply])

  const renderButton = (
    <Stack
      spacing={0.5}
      direction="row"
    >
      <IconButton
        size="small"
        color="warning"
        onClick={editReview.onTrue}
      >
        <Iconify icon="solar:pen-bold" />
      </IconButton>

      <IconButton
        size="small"
        color="error"
        onClick={editReview.onTrue}
      >
        <Iconify icon="solar:trash-bin-trash-bold" />
      </IconButton>
    </Stack>
  );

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
            <Stack direction="row" spacing={0.5} >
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
                  <Iconify icon="ic:round-verified" width={16} />
                </Stack>
              )}
            </Stack>

            {!hasReply && <Rating size="small" value={rating} precision={0.5} readOnly />}
          </Stack>

          {createdAt && (
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                mt: { xs: 1, sm: 0.5 },
                color: 'text.disabled',
              }}
            >
              {fDate(createdAt)}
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

          {!!user && userID === user.id && (
            <Stack spacing={1} direction={{ xs: 'column', sm: 'row' }} alignItems={{ sm: 'center' }}>
              <Typography variant="subtitle2">Want to edit or delete your review?</Typography>

              {renderButton}
            </Stack>
          )}

          {!hasReply && (
            <Stack spacing={1} direction={{ xs: 'column', sm: 'row' }} alignItems={{ sm: 'center' }}>
              <Typography variant="subtitle2">Was this review helpful?</Typography>

              <Stack direction="row" alignItems="center" spacing={1}>
                <Button size="small"
                  color={helpfulClicked.value ? 'primary' : 'inherit'}
                  onClick={helpfulClicked.onToggle}
                  startIcon={<Iconify icon="carbon:thumbs-up" />}>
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
                    <Button variant="outlined" color="primary" onClick={onSubmit}>
                      Reply
                    </Button>
                  </InputAdornment>
                ),
                sx: { height: 48 }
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

      <ProductReviewNewEditForm currentReview={{
        id: id as string,
        rating: rating as number,
        comment: comment as string,
        attachments: attachments
      }} open={editReview.value} onClose={editReview.onFalse} />
    </>
  );
}