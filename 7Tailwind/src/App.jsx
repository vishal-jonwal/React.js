import { useState } from "react"
import "./App.css"
import Card1 from "./Card1"

function App() {
  const [count, setCount] = useState(0)

  let list = {
    hi: "h",
  }

  let myKirana = ["sagar", "tel", "bdam"]

  return (
    <>
      <Card1 views={1004} btnText="Feel More" feature="Happy" />,
      <Card1 views={5504} btnText="Earn More" feature='Money' />
    </>
  )
}

export default App
