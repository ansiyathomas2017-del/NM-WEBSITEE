import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { WishlistProvider } from './context/WishlistProvider.jsx'
import { AddressProvider } from './context/AddressProvider.jsx'
import { OrderProvider } from './context/OrderProvider.jsx'
import { signOut } from './utils/auth.js'

signOut()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WishlistProvider>
      <AddressProvider>
        <OrderProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </OrderProvider>
      </AddressProvider>
    </WishlistProvider>
  </StrictMode>,
)
