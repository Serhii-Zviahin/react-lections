import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App';

ReactDOM.createRoot(document.querySelector('#root') as HTMLElement).render(
  <React.StrictMode>
    <App />
    {/* <Alert />      // так не треба - батьківський компонент має бути один - інші компоненти можна вставляти в нього (в ./components/App.tsx в ) */}
  </React.StrictMode>
);
