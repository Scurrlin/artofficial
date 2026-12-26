import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Focus boxes are for the Tab key: a click or tap hides them, Tab brings them back (see data-pointer in index.css).
window.addEventListener('pointerdown', () => { document.documentElement.dataset.pointer = ''; }, true)
window.addEventListener('keydown', (event) => {
  if (event.key === 'Tab' && !event.ctrlKey && !event.metaKey) delete document.documentElement.dataset.pointer
}, true)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
