import { Link } from 'react-router-dom';

import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { Box, Stack, Typography } from '@mui/material';

import logo from '@/fb/assets/logo.png';
import { ROUTES } from '@/fb/config/routes.js';

const Footer = () => {
  const styles = footerStyles();

  return (
    <Stack
      component="footer"
      direction={{ xs: 'column', sm: 'row' }}
      alignItems="center"
      justifyContent="space-between"
      sx={styles.footer}
    >
      <Box
        component={Link}
        to={ROUTES.HOME}
      >
        <Box
          component="img"
          src={logo}
          alt="Eshop home"
          sx={styles.logo}
        />
      </Box>
      <Typography align="center">Developed by Hillel&apos;s Student Valeriy Korovin</Typography>
      <Stack
        direction="row"
        spacing={1}
      >
        <FacebookIcon />
        <LinkedInIcon />
        <YouTubeIcon />
      </Stack>
    </Stack>
  );
};

const footerStyles = () => ({
  footer: { bgcolor: 'background.footer', px: 3, py: 1, gap: 1 },
  logo: { display: 'block', width: 50 },
});

export default Footer;
