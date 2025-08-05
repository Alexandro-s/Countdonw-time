import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {createBrowserRouter, RouterProvider} from 'react-router-dom'

// Pages
import Home from './routes/Home.jsx'
import Countdown from './routes/Countdown.jsx'

// context
import { CountDownProvider } from './context/CountDownContext.jsx'


// Definindo as rotas da apliccao 
const router = createBrowserRouter([
  {

    // rota 
    path: "/",

    // elemento a ser renderizado
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />
      },

      {
        path: "/countdown",
        element: <Countdown />
      },
    ], 
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Todas as rotas poderam acessa o context */}
    <CountDownProvider>
        {/* providencia as rotas quando pedidas */}
        <RouterProvider router={router} />
   </CountDownProvider>
  </StrictMode>,
)
