import React from 'react'
import { useState } from 'react'
import Tarnary from './components/Tarnary'
const App = () => {
    const[state,setState]=useState(0)
  return (
    <div>
        <h1>{state}</h1>
      <button onClick={()=>setState(state+1)}>increase</button>
      <button onClick={()=>setState(state-1)}>decrease</button>
      <button onClick={()=>setState(0)}>Reset</button> 
      <Tarnary/>
    </div>
  )
}

export default App
