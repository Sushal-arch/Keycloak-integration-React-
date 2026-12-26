import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { AuthProvider } from 'react-oidc-context'
import { oidcConfig } from './auth/auth'

createRoot(document.getElementById('root')!).render(<AuthProvider {...oidcConfig}><App /></AuthProvider>)
