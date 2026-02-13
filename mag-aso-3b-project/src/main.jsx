import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Ensure .jsx is there if it's failing
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)