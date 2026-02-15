import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient,QueryClientProvider } from '@tanstack/react-query'
 const queryClient = new QueryClient ();
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
      <QueryClientProvider client={queryClient}>
    <App />
     </QueryClientProvider>
    </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
)
