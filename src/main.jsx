import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { AudioNarrationProvider } from './context/AudioNarrationContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AudioNarrationProvider>
      <App />
    </AudioNarrationProvider>
  </React.StrictMode>
);