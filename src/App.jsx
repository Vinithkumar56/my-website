import { useState } from 'react'
import './App.css'
import Nav from "./assets/Nav";
import Contact from './assets/Contact';
import Pricepage from './assets/Pricepage';
import Homepage from './assets/Homepage';
import Recentlogo from './assets/Recentlogo';




function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <Nav/>
    <Homepage/> 
    <Recentlogo/>
    <Pricepage/>
    <Contact/>
    
    </>


  )
}

export default App
