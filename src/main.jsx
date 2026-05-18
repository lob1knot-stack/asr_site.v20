import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/MobileOverrides.css'
import './i18n';
import App from './App.jsx'
import adminStore from './admin/store/adminStore';

adminStore.init().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
});
