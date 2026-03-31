import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ProductCatalogProvider } from './context/ProductCatalogContext';
import './index.css';

const rootEl = document.getElementById('root');
if (rootEl == null) throw new Error('#root no existe');

createRoot(rootEl).render(
  <StrictMode>
    <ProductCatalogProvider>
      <App />
    </ProductCatalogProvider>
  </StrictMode>
);
