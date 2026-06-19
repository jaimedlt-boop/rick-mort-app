import React from 'react';
import ReactDOM from 'react-dom/client';
import './css/index.css';   // Importa desde la carpeta css
import App from './App';
// React 18 usa createRoot en lugar de ReactDOM.render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
