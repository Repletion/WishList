import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { WishProvider } from './context/WishContext';
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WishProvider>
      <App />
    </WishProvider>
  </StrictMode>,
)
