import { useState } from "react"

function App() {
  let [value, setCounter] = useState(0)
 
  // let Counter = 0

  let add = () => {
    debugger
    setCounter(preVal => preVal +1) // take value from previous state ok 
    setCounter(preVal => preVal +1)
    setCounter(preVal => preVal +1)
    setCounter(preVal => preVal +1)
    setCounter(preVal => preVal +1)


    // setCounter(value+1) // it's a batch so it updates once or state updates once.
    // setCounter(value+1)
    // setCounter(value+1)
    // setCounter(value+1)
    // setCounter(value+1)
   
    


    console.log("working add", value)
  }
  let min = () => {
    setCounter(value-1)
    console.log("working min", value)
  }

  return (
    <>
      <h1>Counter : {value}</h1>
      <button onClick={add}>add{value} </button>
      <button onClick={min}>min{value} </button>
      <footer>footer {value} </footer>
    </>
  )
}

export default App
