import { useState } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MenuIcon from '@mui/icons-material/Menu';
import { Box, Button, Collapse, Drawer, IconButton, Stack, Typography, useMediaQuery } from '@mui/material';

import Sidebar from '@/componets/Sidebar/Sidebar.jsx';
import { useGetCategoriesQuery } from '@/store/API/slices/fakeStoreApi.js';

const CategoryMenu = () => {
  const desktop = useMediaQuery(theme => theme.breakpoints.up('md'));
  const [open, setOpen] = useState(false);
  const { data, isError, isFetching, refetch } = useGetCategoriesQuery(undefined, { skip: !open });
  const close = () => setOpen(false);
  const links = (
    <Sidebar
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
      sx={{ width: { md: 216 }, flexShrink: 0 }}
    >
      <Button
        color="inherit"
        aria-expanded={open}
        aria-controls={open ? 'category-panel' : undefined}
        onClick={() => setOpen(!open)}
        startIcon={!desktop && <MenuIcon />}
        endIcon={desktop && <ExpandMoreIcon sx={{ transform: open ? 'rotate(180deg)' : undefined }} />}
        sx={{ px: 2 }}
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
            sx: { width: 300, maxWidth: '90vw', p: 2 },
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

export default CategoryMenu;
