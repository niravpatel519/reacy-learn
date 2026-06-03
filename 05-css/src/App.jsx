import { useState } from 'react' 
import './App.css' 
import Headers from './componets/header/Header'
function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
     <Headers />
   </div>
  )
}

export default App
