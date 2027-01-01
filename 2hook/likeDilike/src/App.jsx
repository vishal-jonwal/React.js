import { useState } from 'react'

import './App.css'

function App() {
  let [likes, setlikes] = useState(0)
  let [dislikes, setdislikes] = useState(0)

  function addlike (){
    likes = likes+1;
    setlikes(likes)
  }
  function adddislike(){
    dislikes = dislikes + 1;
    setdislikes(dislikes)
  }

  function restLike(){
    setdislikes(0)
    setlikes(0)
  }
 
  return (
    <>
   <div className="container">
      <div className="card">

        <h1>React is Awesome! 🚀</h1>
        <p>What do you think about React?</p>

        <div className="counter">

          <div className="counter-box">
            <h2>{likes}</h2>
            <button onClick={addlike} className="like-btn">
              ❤️ Like
            </button>
          </div>

          <div className="counter-box">
            <h2>{dislikes}</h2>
            <button onClick={adddislike} className="dislike-btn">
              👎 Dislike
            </button>
          </div>

        </div>

        <button onClick={restLike} className="reset-btn">
          Reset
        </button>

      </div>
    </div>
    </>
  )
}

export default App
