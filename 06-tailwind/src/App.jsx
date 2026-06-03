import { useState } from 'react' 
import './App.css' 
import Headers from './componets/header/Header' 
import Banner from './componets/banner/Banner'
function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
     <Headers />
     <Banner />
   </div>
  )
}

export default App
