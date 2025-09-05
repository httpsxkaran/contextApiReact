import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Homepage from './Homepage.jsx'
import Context from './context/Context.jsx'
import App2 from './App2.jsx'

createRoot(document.getElementById('root')).render(
<Context>
  <App2></App2>
</Context>
)
