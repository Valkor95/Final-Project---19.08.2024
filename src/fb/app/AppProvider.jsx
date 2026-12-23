import PropTypes from 'prop-types';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import { ThemeProvider } from '@mui/material/styles';

import { theme } from '@/fb/lib/theme.js';

import { store } from './store.js';

const AppProvider = props => {
  const { children } = props;

  return (
    <Provider store={store}>
      <BrowserRouter>
        <ThemeProvider theme={theme}>{children}</ThemeProvider>
      </BrowserRouter>
    </Provider>
  );
};

AppProvider.propTypes = { children: PropTypes.node.isRequired };

export default AppProvider;
