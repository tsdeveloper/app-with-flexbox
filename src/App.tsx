import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        <div className="item1">item 1</div>
        <div className="item2">item 2</div>
        <div className="item3">item 3</div>
      </div>
    </>
  )
}

export default App
