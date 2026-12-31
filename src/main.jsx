import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ProgressProvider } from './context/ProgressContext.jsx';
import { ErrorBoundary } from './components/layout/ErrorBoundary.jsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
