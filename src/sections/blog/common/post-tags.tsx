import Skeleton from '@mui/material/Skeleton';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

type Props = {
  tags: string[];
  loading?: boolean;
};

export default function PostTags({ tags, loading }: Props) {
  return (
    <Stack direction="row" alignItems="center" flexWrap="wrap" sx={{ mt: 5 }}>
      <Typography variant="subtitle2" sx={{ mr: 1 }}>
        Tags:
      </Typography>

      <Stack direction="row" flexWrap="wrap" spacing={1}>
        {loading
          ? [...Array(4)].map((_, index) => (
              <Skeleton
                key={index}
                variant="rectangular"
                sx={{ borderRadius: 1 }}
                width={60}
                height={24}
              />
            ))
          : tags?.map((tag) => (
              <Chip key={tag} size="small" variant="soft" label={tag} onClick={() => {}} />
            ))}
      </Stack>
    </Stack>
  );
}
