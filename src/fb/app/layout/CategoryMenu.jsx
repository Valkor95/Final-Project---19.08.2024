import { useState } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MenuIcon from '@mui/icons-material/Menu';
import { Box, Button, Collapse, Drawer, IconButton, Stack, Typography, useMediaQuery } from '@mui/material';

import { useGetCategoriesQuery } from '@/fb/features/catalog/api/catalogApi.js';
import CategoryNavigation from '@/fb/features/catalog/components/CategoryNavigation.jsx';

const CategoryMenu = () => {
  const desktop = useMediaQuery(theme => theme.breakpoints.up('md'));
  const [open, setOpen] = useState(false);
  const { data, isError, isFetching, refetch } = useGetCategoriesQuery(undefined, { skip: !open });
  const styles = categoryMenuStyles(open);
  const close = () => setOpen(false);
  const links = (
    <CategoryNavigation
      categories={data}
      loading={isFetching}
      error={isError}
      onRetry={refetch}
      onSelect={desktop ? undefined : close}
    />
  );

  return (
    <Box
      component="nav"
      aria-label="Product categories"
      sx={styles.navigation}
    >
      <Button
        color="inherit"
        aria-expanded={open}
        aria-controls={open ? 'category-panel' : undefined}
        onClick={() => setOpen(!open)}
        startIcon={!desktop && <MenuIcon />}
        endIcon={desktop && <ExpandMoreIcon sx={styles.expandIcon} />}
        sx={styles.button}
      >
        Categories
      </Button>
      {desktop ? (
        <Collapse
          in={open}
          id="category-panel"
          unmountOnExit
        >
          {links}
        </Collapse>
      ) : (
        <Drawer
          open={open}
          onClose={close}
          PaperProps={{
            id: 'category-panel',
            role: 'dialog',
            'aria-label': 'Categories',
            'aria-modal': true,
            sx: styles.drawerPaper,
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="h6">Categories</Typography>
            <IconButton
              onClick={close}
              aria-label="Close categories"
            >
              <CloseIcon />
            </IconButton>
          </Stack>
          {links}
        </Drawer>
      )}
    </Box>
  );
};

const categoryMenuStyles = open => ({
  navigation: { width: { md: 216 }, flexShrink: 0 },
  expandIcon: { transform: open ? 'rotate(180deg)' : undefined },
  button: { px: 2 },
  drawerPaper: { width: 300, maxWidth: '90vw', p: 2 },
});

export default CategoryMenu;
