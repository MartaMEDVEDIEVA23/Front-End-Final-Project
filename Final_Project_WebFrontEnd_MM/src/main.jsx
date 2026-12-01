import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import GamesHub from './GamesHub.jsx'
import { LoggedUser } from './LoggedUser.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <LoggedUser>
      <App />
    </LoggedUser>
    </BrowserRouter>
  </StrictMode>,
)
