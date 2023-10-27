import Link from '@mui/material/Link';
import Masonry from '@mui/lab/Masonry';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import Grid from '@mui/material/Unstable_Grid2';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { alpha, styled } from '@mui/material/styles';
import Stack, { StackProps } from '@mui/material/Stack';
import InputAdornment from '@mui/material/InputAdornment';
import Button, { buttonClasses } from '@mui/material/Button';
import Box from '@mui/material/Box';

import Logo from 'src/components/logo';
import Iconify from 'src/components/iconify';
import { usePathname } from 'src/routes/hooks';
import { useBoolean } from 'src/hooks/use-boolean';
import { RouterLink } from 'src/routes/components';
import { useResponsive } from 'src/hooks/use-responsive';

import { NavListProps } from './nav/types';
import { pageLinks, navConfig } from './zone-config-navigation';
import { ThemeMode } from 'src/layouts/_common';

// ----------------------------------------------------------------------

const StyledAppStoreButton = styled(Button)(({ theme }) => ({
  flexShrink: 0,
  padding: '5px 12px',
  color: theme.palette.common.white,
  border: `solid 1px ${alpha(theme.palette.common.black, 0.24)}`,
  background: `linear-gradient(180deg, ${theme.palette.grey[900]} 0%, ${theme.palette.common.black} 100%)`,
  [`& .${buttonClasses.startIcon}`]: {
    marginLeft: 0,
  },
}));

export const _socials = [
  {
    value: 'facebook',
    name: 'FaceBook',
    icon: 'eva:facebook-fill',
    color: '#1877F2',
    path: 'https://www.facebook.com/OfficialDurrbar',
  },
  {
    value: 'instagram',
    name: 'Instagram',
    icon: 'ant-design:instagram-filled',
    color: '#E02D69',
    path: 'https://www.instagram.com/officialdurrbar',
  },
  {
    value: 'linkedin',
    name: 'Linkedin',
    icon: 'eva:linkedin-fill',
    color: '#007EBB',
    path: 'https://www.linkedin.com/company/officialdurrbar',
  },
  {
    value: 'x',
    name: 'X',
    icon: 'simple-icons:x',
    color: '#637381',
    path: 'https://x.com/OfficialDurrbar',
  },
];

// ----------------------------------------------------------------------

export default function Footer() {
  const mdUp = useResponsive('up', 'md');

  const mobileList = navConfig.find((i) => i.title === 'Pages')?.children || [];

  const desktopList = pageLinks.sort((listA, listB) => Number(listA.order) - Number(listB.order));

  const renderLists = mdUp ? desktopList : mobileList;

  const mainFooter = (
    <>
      <Box
        component="footer"
        sx={{
          position: 'relative',
          bgcolor: 'background.default',
        }}
      >
        <Divider />

        <Container
          sx={{
            overflow: 'hidden',
            py: { xs: 8, md: 10 },
          }}
        >
          <Grid container spacing={3} justifyContent={{ md: 'space-between' }}>
            <Grid xs={12} md={4}>
              <Stack spacing={{ xs: 3, md: 5 }}>
                <Stack alignItems="flex-start" spacing={3}>
                  <Logo />

                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    The Company of Solution. To provide you the best experiance in life.
                    <br />
                    The best home delivery service in town. We provide delivery service for Clothes,
                    Grocery, Cosmetics, Foods, Pastry Cake etc.
                  </Typography>
                </Stack>

                <Stack spacing={2}>
                  <Stack spacing={1}>
                    <Typography variant="h6">Let’s stay in touch</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Subscribe to our newsletter to receive latest articles to your inbox weekly.
                    </Typography>
                  </Stack>

                  <TextField
                    fullWidth
                    hiddenLabel
                    variant="filled"
                    placeholder="Email address"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            sx={{ mr: -1.25 }}
                          >
                            Subscribe
                          </Button>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>

                <Stack spacing={2}>
                  <Typography variant="h6">Social</Typography>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {_socials.map((social) => (
                      <IconButton
                        key={social.name}
                        sx={{
                          bgcolor: alpha(social.color, 0.05),
                          '&:hover': {
                            bgcolor: alpha(social.color, 0.08),
                          },
                        }}
                        target="_blank"
                        href={social.path}
                      >
                        <Iconify color={social.color} icon={social.icon} />
                      </IconButton>
                    ))}
                  </Stack>
                </Stack>

                <Stack spacing={2}>
                  <Typography variant="h6">Theme Mode</Typography>
                  <ThemeMode />
                </Stack>

                <Stack spacing={2}>
                  <Typography variant="h6">Apps</Typography>
                  <AppStoreButton />
                </Stack>
              </Stack>
            </Grid>

            <Grid xs={12} md={6}>
              {mdUp ? (
                <Masonry columns={4} spacing={2} defaultColumns={4} defaultSpacing={2}>
                  {renderLists.map((list) => (
                    <ListDesktop key={list.subheader} list={list} />
                  ))}
                </Masonry>
              ) : (
                <Stack spacing={1.5}>
                  {renderLists.map((list) => (
                    <ListMobile key={list.subheader} list={list} />
                  ))}
                </Stack>
              )}
            </Grid>
          </Grid>
        </Container>

        <Divider />

        <Container>
          <Stack
            spacing={2.5}
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            sx={{ py: 3, textAlign: 'center' }}
          >
            <Stack direction="row" spacing={3} justifyContent="center">
              <Link
                component={RouterLink}
                variant="caption"
                href="/support"
                sx={{ color: 'text.secondary' }}
              >
                Help Center
              </Link>

              <Link
                component={RouterLink}
                variant="caption"
                href="/terms"
                sx={{ color: 'text.secondary' }}
              >
                Terms of Service
              </Link>
            </Stack>

            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              © 2020&nbsp;-&nbsp;{new Date().getFullYear()} All rights reserved
            </Typography>
          </Stack>
        </Container>
      </Box>
    </>
  );

  return <footer>{mainFooter}</footer>;
}

// ----------------------------------------------------------------------

export function ListDesktop({ list }: { list: NavListProps }) {
  const pathname = usePathname();

  return (
    <Stack spacing={1.5} alignItems="flex-start">
      <Typography variant="subtitle2">{list.subheader}</Typography>

      {list.items?.map((link) => {
        const active = pathname === link.path || pathname === `${link.path}/`;

        return (
          <Link
            component={RouterLink}
            key={link.title}
            href={link.path}
            variant="caption"
            sx={{
              color: 'text.secondary',
              '&:hover': {
                color: 'text.primary',
              },
              ...(active && {
                color: 'text.primary',
                fontWeight: 'fontWeightSemiBold',
              }),
            }}
          >
            {link.title}
          </Link>
        );
      })}
    </Stack>
  );
}

// ----------------------------------------------------------------------

export function ListMobile({ list }: { list: NavListProps }) {
  const pathname = usePathname();

  const listExpand = useBoolean();

  return (
    <Stack spacing={1.5} alignItems="flex-start">
      <Typography
        variant="subtitle2"
        onClick={listExpand.onToggle}
        sx={{
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        {list.subheader}
        <Iconify
          width={16}
          icon={listExpand.value ? 'carbon:chevron-down' : 'carbon:chevron-right'}
          sx={{ ml: 0.5 }}
        />
      </Typography>

      <Collapse in={listExpand.value} unmountOnExit sx={{ width: 1 }}>
        <Stack spacing={1.5} alignItems="flex-start">
          {list.items?.map((link) => (
            <Link
              component={RouterLink}
              key={link.title}
              href={link.path}
              variant="caption"
              sx={{
                color: 'text.secondary',
                '&:hover': {
                  color: 'text.primary',
                },
                ...(pathname === `${link.path}/` && {
                  color: 'text.primary',
                  fontWeight: 'fontWeightSemiBold',
                }),
              }}
            >
              {link.title}
            </Link>
          ))}
        </Stack>
      </Collapse>
    </Stack>
  );
}

// ----------------------------------------------------------------------

function AppStoreButton({ ...other }: StackProps) {
  return (
    <Stack direction="row" flexWrap="wrap" spacing={2} {...other}>
      <StyledAppStoreButton startIcon={<Iconify icon="ri:apple-fill" width={28} />}>
        <Stack alignItems="flex-start">
          <Typography variant="caption" sx={{ opacity: 0.72 }}>
            Download on the
          </Typography>

          <Typography variant="h6" sx={{ mt: -0.5 }}>
            Apple Store
          </Typography>
        </Stack>
      </StyledAppStoreButton>

      <StyledAppStoreButton startIcon={<Iconify icon="logos:google-play-icon" width={28} />}>
        <Stack alignItems="flex-start">
          <Typography variant="caption" sx={{ opacity: 0.72 }}>
            Download from
          </Typography>

          <Typography variant="h6" sx={{ mt: -0.5 }}>
            Google Play
          </Typography>
        </Stack>
      </StyledAppStoreButton>
    </Stack>
  );
}
