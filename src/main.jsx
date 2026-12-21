import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/tokens.css'
import './styles/base.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/sketch.css'
import './styles/studio.css'
import './styles/kitchens.css'
import './styles/threeways.css'
import './styles/process.css'
import './styles/enquiry.css'
import './styles/project.css'
import './styles/areas.css'
import './styles/faq.css'
import './styles/footer.css'
import './styles/modal.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
