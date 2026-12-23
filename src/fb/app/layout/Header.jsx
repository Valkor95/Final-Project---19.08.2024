import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import { AppBar, Badge, Box, IconButton, InputBase, Toolbar } from '@mui/material';

import logo from '@/fb/assets/logo.png';
import { ROUTES } from '@/fb/config/routes.js';

const Header = props => {
  const { itemsCount } = props;
  const styles = headerStyles();

  return (
    <AppBar
      position="static"
      color="transparent"
      elevation={0}
      sx={styles.appBar}
    >
      <Toolbar sx={styles.toolbar}>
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
        <InputBase
          placeholder="Search…"
          inputProps={{ 'aria-label': 'Search (unavailable)' }}
          readOnly
          startAdornment={<SearchIcon sx={styles.searchIcon} />}
          sx={styles.searchInput}
        />
        <Box
          component={Link}
          to={ROUTES.HOME}
          sx={styles.accountLink}
        >
          <AccountCircleIcon fontSize="large" />
          Guest
        </Box>
        <IconButton
          component={Link}
          to={ROUTES.CART}
          aria-label={`Cart (${itemsCount})`}
          color="inherit"
        >
          <Badge
            badgeContent={itemsCount}
            max={Number.MAX_SAFE_INTEGER}
            color="primary"
          >
            <AddShoppingCartIcon fontSize="large" />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

const headerStyles = () => ({
  appBar: {
    bgcolor: 'background.header',
    color: 'text.primary',
  },
  toolbar: {
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: { xs: 1, sm: 3, md: 5 },
    py: 1,
  },
  logo: {
    width: { xs: 112, sm: 150 },
    display: 'block',
  },
  searchIcon: {
    mr: 1,
  },
  searchInput: {
    ml: 'auto',
    order: { xs: 1, sm: 0 },
    width: { xs: '100%', sm: 190, md: 240 },
    bgcolor: 'action.selected',
    borderRadius: 1,
    px: 2,
    py: 0.5,
    '&.Mui-focused': { outline: '2px solid', outlineColor: 'primary.main' },
  },
  accountLink: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    color: 'inherit',
    textDecoration: 'none',
  },
});

Header.propTypes = { itemsCount: PropTypes.number.isRequired };

export default Header;
