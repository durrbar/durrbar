/* eslint-disable react/display-name */
import { forwardRef } from 'react';
// @mui
import { useTheme } from '@mui/material/styles';
import Link from '@mui/material/Link';
import Box, { BoxProps } from '@mui/material/Box';
// routes
import { RouterLink } from 'src/routes/components';
import { assetsUrl } from 'src/config-global';

// ----------------------------------------------------------------------

export interface LogoProps extends BoxProps {
  disabledLink?: boolean;
  iconOnly?: boolean;
  siteName?: "TasfiaShopping" | "NandonicChoya" | "Durrbar";
}

const Logo = forwardRef<HTMLDivElement, LogoProps>(
  ({ disabledLink = false,
     iconOnly = false,
     siteName,
     sx }) => {
    
    let logo;
    let logoFull;
  
    switch (siteName) {
      case "TasfiaShopping":
        logo = (
          <Box
            component="img"
            src={`${assetsUrl}/logo/tasfiashopping-icon.svg`}
            sx={{ width: 40, height: 40, cursor: 'pointer', ...sx }}
          />
        );
        
        logoFull = (
          <Box
           component="img"
           src={`${assetsUrl}/logo/tasfiashopping-full-logo.svg`}
           sx={{ width: 160, height: 40, cursor: 'pointer', ...sx }}
          />
        );
      break;
  
      case "NandonicChoya":
        logo = (
          <Box
            component="img"
            src={`${assetsUrl}/logo/nandonic-9-png.png`}
            sx={{ width: 40, height: 40, cursor: 'pointer', ...sx }}
          />
        );
          
        logoFull = (
          <Box
            component="img"
            src={`${assetsUrl}/logo/nandonicchoya-logo.png`}
            sx={{ width: 122, height: 30, cursor: 'pointer', ...sx }}
          />
        );
        break;
    
      default:
        logo = (
          <Box
            component="img"
            src={`${assetsUrl}/logo/durrbar-icon.svg`}
            sx={{ width: 40, height: 40, cursor: 'pointer', ...sx }}
          />
        );
        
        logoFull = (
          <Box
            component="img"
            src={`${assetsUrl}/logo/durrbar-full-logo.svg`}
            sx={{ width: 160, height: 30, cursor: 'pointer', ...sx }}
          />
        );
      break;
    }

    if (disabledLink && iconOnly) {
      return logo;
    }

    if (iconOnly) {
      return (
        <Link component={RouterLink} href="/" sx={{ display: 'contents' }}>
          {logo}
        </Link>
      );
    }

    if (disabledLink) {
      return logo;
    }

    return (
      <Link component={RouterLink} href="/" sx={{ display: 'contents' }}>
        {logoFull}
      </Link>
    );
  }
);

export default Logo;
