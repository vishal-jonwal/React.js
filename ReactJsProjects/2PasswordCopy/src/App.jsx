import { useState, useCallback, useEffect, useRef } from "react"

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //useRef hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = " "
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed, setPassword])

  // const copyPasswordToClipboard = useCallback(() => {
  //   passwordRef.current?.select();
  //   passwordRef.current?.setSelectionRange(0, 999);
  //   window.navigator.clipboard.writeText(password);
  // }, [password])

  const copyPasswordToClipboard = useCallback(async () => {
    try {
      passwordRef.current?.select()
      passwordRef.current?.setSelectionRange(0, 999)

      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(password)
      } else {
        // Fallback method
        const textArea = document.createElement("textarea")
        textArea.value = password

        document.body.appendChild(textArea)
        textArea.select()

        document.execCommand("copy")
        document.body.removeChild(textArea)
      }

      alert("Password copied successfully!")
    } catch (error) {
      console.error("Copy failed:", error)
      alert("Unable to copy password!")
    }
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])
  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-[#93D486] text-orange-500">
      <h1 className="text-blue-800 text-center my-3 font-bold">Password generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-1 px-3 bg-[#DCEFC4] text-black "
          placeholder="Password"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className="outline-non cursor-pointer bg-blue-500 hover:bg-blue-600 text-[#DCEFC4] px-3 py-0.5 shrink-0"
        >
          copy
        </button>
      </div>
      <div className="flex text-sm gap-x-2">
        <div className="flex items-center gap-x-1">
          
          <input placeholder="Password!" type="range" min={4}  max={8} value={length} onChange={(e)=>{
            setLength(e.target.value)
          }}  />

          <label className="text-black">Length: {length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={numberAllowed}
            id="numberInput"
            onChange={() => {
              setNumberAllowed((prev) => !prev)
            }}
          />
          <label htmlFor="numberInput" className="text-black" >Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={charAllowed}
            id="characterInput"
            onChange={() => {
              setCharAllowed((prev) => !prev)
            }}
          />
          <label htmlFor="characterInput" className="text-black">Characters</label>
        </div>
      </div>
    </div>
  )
}

export default App
