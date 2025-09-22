import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Nav from './Nav'
import First from './First'


function App() {
  const [count, setCount] = useState(0)

  return (
   <>

   <Nav/>

   <First/>

   </>
  )
}

export default App
