
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ApolloProvider } from '@apollo/client/react'
import { ProgresoProvider } from './context/ProgresoContext'
import client from './apollo/client'
import App from './App.jsx'
import './index.css'

async function iniciarAplicacion() {
  const { worker } = await import('./mocks/browser')

  await worker.start({
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
    onUnhandledRequest: 'warn',
  })

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={client}>
        <ProgresoProvider>
          <App />
        </ProgresoProvider>
      </ApolloProvider>
    </StrictMode>,
  )
}

iniciarAplicacion().catch((error) => {
  console.error('Error al iniciar FIT TRACK:', error)
})
