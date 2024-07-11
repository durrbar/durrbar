import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function PostSocialsShare() {
  const handleFBShare = () => {
    const urlToShare = 'https://www.durrbar.com/'; // Replace with your actual website URL

    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${urlToShare}&amp;src=sdkpreparse`;

    window.open(facebookShareUrl, '_blank', 'width=550,height=350');
  };

  const handleTwitterShare = () => {
    const tweetText = 'Check out this awesome content!';
    const urlToShare = 'https://www.durrbar.com/'; // Replace with your actual website URL

    const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      tweetText
    )}&url=${encodeURIComponent(urlToShare)}`;

    window.open(twitterShareUrl, '_blank', 'width=550,height=350');
  };

  const socialsShare = [
    {
      value: 'facebook',
      label: 'FaceBook',
      icon: 'carbon:logo-facebook',
      color: '#1877F2',
      path: 'https://www.facebook.com/Durrbar',
      onShare: handleFBShare,
    },
    {
      value: 'instagram',
      label: 'Instagram',
      icon: 'carbon:logo-instagram',
      color: '#E02D69',
      path: 'https://www.instagram.com/officialdurrbar',
    },
    {
      value: 'linkedin',
      label: 'Linkedin',
      icon: 'carbon:logo-linkedin',
      color: '#007EBB',
      path: 'https://www.linkedin.com/company/officialdurrbar',
    },
    {
      value: 'twitter',
      label: 'Twitter',
      icon: 'carbon:logo-twitter',
      color: '#00AAEC',
      path: 'https://www.twitter.com/OfficialDurrbar',
      onShare: handleTwitterShare,
    },
  ];
  return (
    <Stack direction="row">
      <Typography variant="subtitle2" sx={{ mt: 0.75, mr: 1.5 }}>
        Share:
      </Typography>

      <Stack direction="row" alignItems="center" flexWrap="wrap">
        {socialsShare.map((social) => (
          <Button
            key={social.value}
            size="small"
            variant="outlined"
            onClick={social.onShare}
            startIcon={<Iconify icon={social.icon} />}
            sx={{
              m: 0.5,
              flexShrink: 0,
              color: social.color,
              borderColor: social.color,
              '&:hover': {
                borderColor: social.color,
                bgcolor: alpha(social.color, 0.08),
              },
            }}
          >
            {social.label}
          </Button>
        ))}
      </Stack>
    </Stack>
  );
}
