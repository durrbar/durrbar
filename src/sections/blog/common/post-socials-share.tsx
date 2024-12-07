import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { CONFIG } from 'src/config-global';

import { SvgColor } from 'src/components/svg-color';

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
      label: 'Facebook',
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
    <Box gap={1.5} display="flex" sx={{ mt: 5 }}>
      <Box component="span" sx={{ lineHeight: '30px', typography: 'subtitle2' }}>
        Share:
      </Box>
      <Box gap={1} display="flex" alignItems="center" flexWrap="wrap">
        {socialsShare.map((social) => (
          <Button
            key={social.value}
            size="small"
            variant="outlined"
            onClick={social.onShare}
            startIcon={
              (social.value === 'twitter' && (
                <SvgColor
                  width={20}
                  src={`${CONFIG.site.assetURL}/assets/icons/socials/ic-${social.value}.svg`}
                />
              )) || (
                <Box
                  component="img"
                  loading="lazy"
                  alt={social.label}
                  src={`${CONFIG.site.assetURL}/assets/icons/socials/ic-${social.value}.svg`}
                  sx={{ width: 20, height: 20 }}
                />
              )
            }
          >
            {social.label}
          </Button>
        ))}
      </Box>
    </Box>
  );
}
