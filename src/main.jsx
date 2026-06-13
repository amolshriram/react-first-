import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { CustomNav } from './Components/CustomNav.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { CustomCausals } from './Components/CustomCausals.jsx';
import { CounterApp } from './Components/CounterApp.jsx';
import { Products } from './Components/Products.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CustomNav/>
    <CustomCausals/>
    <CounterApp/>
    <Products/>
  </StrictMode>,
)
