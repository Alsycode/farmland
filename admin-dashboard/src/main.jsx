// path: src/main.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ToastContainer from './components/toast';
import ErrorBoundary from './components/errorBoundary';
import '@syncfusion/ej2-base/styles/material.css';
import '@syncfusion/ej2-buttons/styles/material.css';
import '@syncfusion/ej2-inputs/styles/material.css';
import '@syncfusion/ej2-lists/styles/material.css';     // often needed
import '@syncfusion/ej2-popups/styles/material.css';
import '@syncfusion/ej2-navigations/styles/material.css'; // sometimes required
import '@syncfusion/ej2-richtexteditor/styles/material.css';

// Keep the icons (they work fine with light theme):
import '@syncfusion/ej2-icons/styles/material.css';


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <ToastProvider>
      
          <BrowserRouter>
            <AuthProvider>
            <App />
            </AuthProvider>
          </BrowserRouter>
   
        <ToastContainer />
      </ToastProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
