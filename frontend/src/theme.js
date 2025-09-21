// in frontend/src/theme.js

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'dark', // Try 'light' or 'dark'
        primary: {
            main: '#3f51b5', // A nice indigo color
        },
        secondary: {
            main: '#f50057', // A vibrant pink
        },
        background: {
            default: '#121212', // For dark mode
            paper: '#1e1e1e',   // For dark mode surfaces
        },
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        h1: { fontSize: '2.5rem', fontWeight: 600 },
        h2: { fontSize: '2rem', fontWeight: 600 },
        h3: { fontSize: '1.75rem', fontWeight: 600 },
        h4: { fontSize: '1.5rem', fontWeight: 500 },
    },
});

export default theme;