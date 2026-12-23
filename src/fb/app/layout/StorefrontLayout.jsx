import PropTypes from 'prop-types';

import { Box, Container, Stack } from '@mui/material';

import Footer from './Footer.jsx';
import Header from './Header.jsx';

const StorefrontLayout = props => {
  const { children, cartCount, navigation } = props;
  const styles = storefrontLayoutStyles();

  return (
    <Container
      maxWidth="xl"
      sx={styles.container}
    >
      <Header itemsCount={cartCount} />
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        sx={styles.content}
      >
        {navigation}
        <Box
          component="main"
          sx={styles.main}
        >
          {children}
        </Box>
      </Stack>
      <Footer />
    </Container>
  );
};

const storefrontLayoutStyles = () => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    py: { xs: 2, md: 6 },
    gap: { xs: 2, md: 6 },
  },
  content: { flex: 1, gap: { xs: 1, md: 3 } },
  main: { flex: 1, minWidth: 0, overflowWrap: 'anywhere' },
});

StorefrontLayout.propTypes = {
  children: PropTypes.node.isRequired,
  cartCount: PropTypes.number.isRequired,
  navigation: PropTypes.node.isRequired,
};

export default StorefrontLayout;
