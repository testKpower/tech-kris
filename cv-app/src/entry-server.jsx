import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import Portfolio from './Portfolio.jsx';

export const render = () => renderToString(<App />);
export const renderPortfolio = () => renderToString(<Portfolio />);
