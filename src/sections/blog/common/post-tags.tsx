import type { ITagItem } from 'src/types/tag';

import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

type Props = {
  tags: ITagItem[];
};

export default function PostTags({ tags }: Props) {
  return (
    <Stack direction="row" alignItems="center" flexWrap="wrap">
      <Typography variant="subtitle2" sx={{ mr: 1 }}>
        Tags:
      </Typography>

      <Stack direction="row" flexWrap="wrap" spacing={1}>
        {tags?.map((tag) => (
          <Chip key={tag.id} size="small" variant="soft" label={tag.name.en} onClick={() => {}} />
        ))}
      </Stack>
    </Stack>
  );
}
