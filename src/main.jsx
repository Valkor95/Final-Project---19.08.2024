import 'bootstrap/dist/css/bootstrap.min.css';
import { createRoot } from 'react-dom/client';

import App from '@/fb/app/App.jsx';
import AppProvider from '@/fb/app/AppProvider.jsx';

createRoot(document.getElementById('root')).render(
  <AppProvider>
    <App />
  </AppProvider>,
);
