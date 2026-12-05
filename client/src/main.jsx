import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { CartProvider } from './context/CartContext.jsx';
import './styles/main.css';
import './styles/premium.css';
import './styles/pro.css';
createRoot(document.getElementById('root')).render(<CartProvider><App /></CartProvider>);
