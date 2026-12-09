import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const browserLanguage = navigator.languages?.[0] || navigator.language || 'en'
const appLanguage = browserLanguage.toLowerCase().startsWith('fr') ? 'fr' : 'en'

document.documentElement.lang = appLanguage

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App language={appLanguage} />
  </React.StrictMode>,
)
