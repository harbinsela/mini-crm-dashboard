import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import App from './App.jsx';
import { StyleProvider } from '@ant-design/cssinjs';
import { App as AntdApp } from 'antd';
import 'antd/dist/reset.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        {/* StyleProvider with layer fixes antd v5 + React 19 style conflicts */}
        <StyleProvider layer>
          <AntdApp>
            <App />
          </AntdApp>
        </StyleProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
