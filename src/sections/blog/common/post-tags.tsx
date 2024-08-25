
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

type Props = {
  tags: string[];
};

export function PostTags({ tags }: Props) {
  console.log('tags', tags)
  return (
    <Stack direction="row" alignItems="center" flexWrap="wrap">
      <Typography variant="subtitle2" sx={{ mr: 1 }}>
        Tags:
      </Typography>

      <Stack direction="row" flexWrap="wrap" spacing={1}>
        {tags?.map((tag) => (
          <Chip key={tag} size="small" variant="soft" label={tag} onClick={() => { }} />
        ))}
      </Stack>
    </Stack>
  );
}
