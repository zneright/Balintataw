import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/texturina/wght.css';
import '@fontsource/alegreya-sans/400.css';
import '@fontsource/alegreya-sans/500.css';
import '@fontsource/alegreya-sans/700.css';
import '@fontsource/alegreya-sans/400-italic.css';
import '@fontsource/alegreya-sans/700-italic.css';
import '@fontsource/noto-sans-tagalog/400.css';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
