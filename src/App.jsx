import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [pokemonList, setPokemonList] = useState(1)

useEffect(() => {
    const getData = async () => {
      const response = await fetch(`http://localhost:1337/api/pokemon/`)
      const data = await response.json()
      setPokemonList(data.div)
     
    }
    getData ()
  }, [])
  return (
    <div className="App">
      <div>
      
      </div>

     
       
     
    </div>
  )
}

export default App
