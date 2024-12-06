import type { IDateValue } from 'src/types/common';
import type { ICommentItem } from 'src/types/comment';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import ListItem from '@mui/material/ListItem';
import { InputAdornment } from '@mui/material';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { useBoolean } from 'src/hooks/use-boolean';

import { fDate, formatStr } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';

import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

type Props = {
  id: string;
  name: string;
  avatarUrl: string;
  userId: string;
  message: string;
  tagUser?: string;
  createdAt: IDateValue;
  hasReply?: boolean;
  onCreate: (data: Partial<ICommentItem>, commentId?: string) => void;
  onDelete: (commentId: string) => void;
};

export function CommentItem({
  id,
  name,
  avatarUrl,
  userId,
  message,
  tagUser,
  createdAt,
  hasReply,
  onCreate,
  onDelete,
}: Props) {
  const reply = useBoolean();
  const [replyText, setReplyText] = useState('');

  const { user } = useAuthContext();

  return (
    <ListItem
      sx={{
        p: 0,
        alignItems: 'flex-start',
        ...(hasReply && {
          pl: 8,
          pt: 3,
        }),
      }}
    >
      <Avatar alt={name} src={avatarUrl} sx={{ mr: 2, width: 48, height: 48 }} />

      <Stack
        flexGrow={1}
        sx={{
          pb: 3,
          borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}`,
        }}
      >
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          {name}
        </Typography>

        <Typography variant="caption" sx={{ color: 'text.disabled' }}>
          {fDate(createdAt, formatStr.dateTime)}
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          {tagUser && (
            <Box component="strong" sx={{ mr: 0.5 }}>
              @{tagUser}
            </Box>
          )}
          {message}
        </Typography>

        {reply.value && (
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              autoFocus
              hiddenLabel
              placeholder="Write reply..."
              onChange={(e) => {
                setReplyText(e.target.value);
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Button
                      variant="soft"
                      color="primary"
                      onClick={() => {
                        onCreate({ content: replyText }, id);
                        setReplyText('');
                      }}
                    >
                      Reply
                    </Button>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        )}
      </Stack>

      <Stack spacing={2} direction="row" sx={{ right: 0, position: 'absolute' }}>
        {!hasReply && (
          <Button
            size="small"
            color={reply.value ? 'primary' : 'inherit'}
            startIcon={<Iconify icon="solar:pen-bold" width={16} />}
            onClick={reply.onToggle}
          >
            Reply
          </Button>
        )}

        {user && user.id === userId && (
          <IconButton
            color="error"
            onClick={() => {
              onDelete(id);
            }}
          >
            <Iconify icon="solar:trash-bin-2-bold" width={16} />
          </IconButton>
        )}
      </Stack>
    </ListItem>
  );
}
