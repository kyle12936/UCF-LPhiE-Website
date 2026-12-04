import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
// Global CSS must be imported BEFORE App so component CSS can override it.
import './index.css';
import App from './App.jsx';

// HashRouter keeps URLs like /#/roster, so page refreshes work on GitHub Pages
// (which can't redirect unknown paths to index.html).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
