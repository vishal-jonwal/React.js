import { useState } from "react"

import "./App.css"

function App() {
  let [count, setCount] = useState(0)

  function add() {
    setCount(count + 1)
  }

  function min() {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  function reset() {
    setCount((count = 0))
  }

  return (
    <>
      <div className="counter-con">
        <h1>Counter</h1>
        <div className="counterValue">{count}</div>
        <div className="opreation-con">
          <button className="add" onClick={add}>
            +
          </button>
          <button className="reset" onClick={reset}>Reset</button>
          <button className="min" onClick={min}>
            -
          </button>
        </div>
      </div>
    </>
  )
}

export default App
