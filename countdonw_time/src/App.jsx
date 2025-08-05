import VideoComponts from './components/VideoComponts'
import Title from './components/Title'
import Counter from './components/Counter'
import './App.css'
import useCountdown from './hooks/useCountdown'
import { Outlet } from 'react-router-dom'


function App() {
  return (
    <div className="App">
      <VideoComponts />
{/*    
          Renderiza os components filhos da atual rota */}
         <Outlet />
        </div>
     
 
 
  )
}

export default App
