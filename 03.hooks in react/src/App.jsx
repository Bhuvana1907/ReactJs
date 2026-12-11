import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  let [counter, setCounter]=useState(10)
//let counter=10;

  const addValue=() =>{
    //console.log("Value incremeneted",Math.random());
    //counter ++
   // counter +=1
    setCounter(counter+1)
    console.log("counter",counter);
    
  }
   const subValue=() =>{
    //console.log("Value incremeneted",Math.random());
    //counter ++
   // counter +=1
    setCounter(counter-1)
    console.log("counter",counter);
    
  }


  return (
    <>
    <h1>hey everyone, hi all...</h1>
    <h3>Counter: {counter}</h3>
    <button onClick={addValue}>Increment by 1</button>
    <button onClick={subValue}>Decrement by 1</button>
      
    </>
  )
}

export default App
