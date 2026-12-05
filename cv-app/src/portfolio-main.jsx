import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import './index.css';
import Portfolio from './Portfolio.jsx';

const root = document.getElementById('root');
const app = <StrictMode><Portfolio /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
