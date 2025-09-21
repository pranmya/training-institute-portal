import React from 'react'; // Import React
import { createRoot } from 'react-dom/client'; // Keep this import
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';

// --- THE FIX IS HERE ---
// 1. Get the root element from the HTML
const rootElement = document.getElementById('root');

// 2. Create a root using the 'createRoot' function you imported
const root = createRoot(rootElement);

// 3. Render your app inside the root
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);