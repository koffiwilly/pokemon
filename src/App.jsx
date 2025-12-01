import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
      </div>

      <div>
        <a
          href="https://occ-0-8407-92.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABdUHPu2AmsdSwALVHPueZYcsNPLb_ULHcKprf8oHIA3LZhB4MyCIbygPM_Lb3qZGtMTCo0LxB25YuEhgnv-zumVhHpeLOywhF4SL.jpg?r=db8"
        
        >
        </a>
      </div>
    </div>
  )
}

export default App
