import { useState } from "react"

function App() {
  let [newName, setName] = useState("Vishal")
  let [inputName, setInputName] = useState("")

  function replaceName() {
    setName(inputName)
  }

  return (
    <>
      <h2>Student Introduction</h2>
      <p>
        Hello! My name is {newName}, and I am currently learning React.js.{" "}
        {newName}
        -is passionate about web development and loves creating modern and
        responsive websites. Every day, {newName} spends time learning new
        technologies, practicing JavaScript, and improving his programming
        skills. {newName} believes that consistency and hard work are the keys
        to becoming a successful developer. In the future, {newName} wants to
        become a professional frontend developer and work with a great
        development team.
        {newName} also enjoys playing cricket, exploring new technologies, and
        learning something new every day. His dream is to build useful digital
        products that solve real-world problems.
      </p>
      <h2>Professional Introduction</h2>
      <p>
        Meet {newName}, an enthusiastic developer who enjoys turning creative
        ideas into real-world websites. {newName} started his journey with HTML,
        CSS, and JavaScript. Now, {newName} is exploring React.js to understand
        component-based development. {newName} enjoys building projects, solving
        coding challenges, and experimenting with different designs. His goal is
        to create beautiful user experiences and become confident in frontend
        development.
      </p>
      <button onClick={replaceName}>Replace Name</button>
      <input
        type="text"
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
      />
      
    </>
  )
}

export default App
