import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ReduxProvider } from './store/provider';
import './ui/styles/globalStyles.css';
import App from './app/App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <ReduxProvider>
      <BrowserRouter> 
        <App />
      </BrowserRouter>
    </ReduxProvider> 
  </React.StrictMode>
);