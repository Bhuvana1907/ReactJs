import { useState } from 'react'

import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import cards from './components/cards'
cards

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h2 className='bg-yellow-400 text-red-500 rounded-xl'>Hey we are supposed to test tailwind css!</h2>
    <div className="flex flex-col items-center gap-6 p-7 md:flex-row rounded-2xl">
  <div>
    <img className="size-48 shadow-xl rounded-md" alt="" src="https://gratisography.com/wp-content/uploads/2025/05/gratisography-moon-robot-800x525.jpg" />
  </div>
  <div className="flex items-center md:items-start">
    <span className="text-2xl font-medium">Class Warfare</span>
    <span className="font-medium text-sky-500">The Anti-Patterns</span>
    <span className="flex gap-2 font-medium text-gray-600 dark:text-gray-400">
      <span>No. 4</span>
      <span>·</span>
      <span>2025</span>
    </span>
  </div>
</div>
    

     
    </>
  )
}

export default App 
