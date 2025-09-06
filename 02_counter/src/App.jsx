import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter, setCounter] = useState(0) // usestate is a hook which is used to update the state of a variable on UI before this we use to use document.query selector in js for this work but now it updates the variable everywhere on the web page. the name counter and setCounter are just conventions they can be anything

  // the below set counters will update the value only once in one click doesnt matter how many time we write counter + 1 

  const addValue = () => {
    if (counter<=19){
      
      setCounter(counter + 1)
      setCounter(counter + 1)
      setCounter(counter + 1)
      setCounter(counter + 1)
  }
}

  // if we want to update a variable multiple times at one click
  
//   const addValue = () => {
//     if (counter<=19){
//       setCounter(prevCounter => prevCounter + 1)
//       setCounter(prevCounter => prevCounter + 1)
//       setCounter(prevCounter => prevCounter + 1)
//       setCounter(prevCounter => prevCounter + 1)
//   }
// }

  const decreaseValue = () => {
    if (counter>=1){
      setCounter(counter - 1)
    }
  }

  return (
    <>
      <h1>React with tea</h1>
      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>Add value {counter}</button>
      <br />
      <button onClick={decreaseValue}>Decrease value {counter}</button>
    </>
  )
}

export default App
