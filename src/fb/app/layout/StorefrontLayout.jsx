import PropTypes from 'prop-types';

import { Box, Container, Stack } from '@mui/material';

import Footer from './Footer.jsx';
import Header from './Header.jsx';

const StorefrontLayout = ({ children, cartCount, navigation }) => (
  <Container
    maxWidth="xl"
    sx={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      py: { xs: 2, md: 6 },
      gap: { xs: 2, md: 6 },
    }}
  >
    <Header itemsCount={cartCount} />
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      sx={{ flex: 1, gap: { xs: 1, md: 3 } }}
    >
      {navigation}
      <Box
        component="main"
        sx={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}
      >
        {children}
      </Box>
    </Stack>
    <Footer />
  </Container>
);

StorefrontLayout.propTypes = {
  children: PropTypes.node.isRequired,
  cartCount: PropTypes.number.isRequired,
  navigation: PropTypes.node.isRequired,
};

export default StorefrontLayout;
