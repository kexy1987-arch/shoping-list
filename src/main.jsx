import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import AddToShopingList from './shoplist.jsx'



createRoot(document.getElementById('shoplist')).render(
  <StrictMode>
    <AddToShopingList />
  </StrictMode>,
)
