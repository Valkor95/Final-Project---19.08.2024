import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

import { Button, List, ListItemButton, Typography } from '@mui/material';

import { ROUTES } from '@/fb/config/routes.js';

const CategoryNavigation = props => {
  const { categories = [], loading, error, onRetry, onSelect } = props;
  const styles = categoryNavigationStyles();

  if (loading) return <Typography role="status">Loading categories…</Typography>;
  if (error) return <Button onClick={onRetry}>Retry loading categories</Button>;

  return (
    <List
      component="div"
      sx={styles.list}
    >
      {categories.map(category => (
        <ListItemButton
          key={category}
          component={NavLink}
          to={`${ROUTES.CATEGORY}/${encodeURIComponent(category)}`}
          onClick={onSelect}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </ListItemButton>
      ))}
      <ListItemButton
        component={NavLink}
        to={ROUTES.HOME}
        end
        onClick={onSelect}
      >
        All
      </ListItemButton>
    </List>
  );
};

const categoryNavigationStyles = () => ({
  list: { '& .active': { bgcolor: 'action.selected' }, overflowWrap: 'anywhere' },
});

CategoryNavigation.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string),
  loading: PropTypes.bool.isRequired,
  error: PropTypes.bool.isRequired,
  onRetry: PropTypes.func.isRequired,
  onSelect: PropTypes.func,
};

export default CategoryNavigation;
