
import React from 'react'
import{ useState } from 'react'

import Chai from './Chai.jsx'
function App() {

  let [counter, setCounter] = useState(0);

  const handleAdd = () => {
    
    console.log("value added", counter);
    if(counter >= 10){
      return;
    }
    setCounter(counter + 1);
  }
  const handleRemove = () => {
    console.log("value removed", counter);
  
    if(counter === 0){
      return;
    } 
    setCounter(counter - 1);
  } 


  return (
    <>
    <h1>Hello from App.jsx!</h1>
    <p>Counter value: {counter}</p>
     <button onClick={handleAdd}>Add value</button>
     <button onClick={handleRemove}> Remove value</button>

    </>
  )
}

export default App
