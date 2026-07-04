import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CookiesProvider } from 'react-cookie';
import { ColorProvider } from "./Compnent/ColorSwitcher/ColorContext.jsx";
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <CookiesProvider>
  <ColorProvider>
  <StrictMode>
    <App />
  </StrictMode>
  </ColorProvider>
  </CookiesProvider>
);
