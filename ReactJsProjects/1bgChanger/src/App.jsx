import { useState } from "react"

function App() {
  let [color,setColor] = useState('black')
  console.log(typeof color);

 

  return (
    <>
      <div className="body  w-full h-screen duration-800 flex   justify-center items-end pb-20" style={{backgroundColor:color}}>
        <div className="btn-area w-200 bg-white h-12 p-4 rounded-xl flex gap-4 justify-center items-center  ">
          <button onClick={(e)=>{
          setColor(e.currentTarget.innerText)
          }}  className="bg-red-700 flex justify-center align-center w-24 h-8 items-center rounded-xl text-white cursor-pointer ">
            Red
          </button>

          <button onClick={(e)=>{
          setColor('blue')
          }} className="bg-blue-800 flex justify-center align-center w-24 h-8 items-center rounded-xl text-white cursor-pointer  ">
            Blue
          </button>

          <button onClick={(e)=>{
          setColor(e.currentTarget.innerText)
          }} className="bg-yellow-500 flex justify-center align-center w-24 h-8 items-center rounded-xl text-white cursor-pointer ">
            Yellow
          </button>

          <button onClick={(e)=>{
          setColor(e.currentTarget.innerText)
          }} className="bg-orange-500 flex justify-center align-center w-24 h-8 items-center rounded-xl text-white cursor-pointer ">
            Orange
          </button>

          <button onClick={(e)=>{
          setColor(e.currentTarget.innerText)
          }} className="bg-pink-400 flex justify-center align-center w-24 h-8 items-center rounded-xl text-white cursor-pointer ">
              Pink
          </button>

          <button value='black' onClick={(e)=>{
          setColor(e.currentTarget.value)
          }} className="bg-black flex justify-center align-center w-24 h-8 items-center rounded-xl text-white cursor-pointer ">
              ResetColor
          </button>
        </div>
      </div>
    </>
  )
}
export default App
