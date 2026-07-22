import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
import App from './components/App'
//import ShoppingCart from './components/ShoppingCart2'
//import ListComponent from './components/ListComponent'
//import ShoppingCart from './components/ShoppingCart'

//<App title="Greeting Lifting State Up Demo" defaultName="Hellow Marwan" />
// <ShoppingCart store="Amazon" />

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App title="My Greeting Component for QHO-540" defaultName='John Smith' />
    
  </StrictMode>,
)
