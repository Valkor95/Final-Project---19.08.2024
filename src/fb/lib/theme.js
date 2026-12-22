import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    background: { header: '#d9d9d9', footer: '#e6e6e6' },
  },
  typography: {
    fontFamily: 'Roboto, "Helvetica Neue", Arial, sans-serif',
    button: { fontWeight: 500, letterSpacing: '0.03em' },
  },
  components: {
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: '3px solid #1557a2', outlineOffset: 2 },
        },
      },
    },
  },
});
