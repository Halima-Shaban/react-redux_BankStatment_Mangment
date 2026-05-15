import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import bankSystem from './store/bank_system.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={bankSystem}>
      <App />
    </Provider>
  </StrictMode>,
)
