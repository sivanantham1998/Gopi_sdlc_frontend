import { useState } from "react"
import axios from 'axios'

function App() {
  const [email,setmail]=useState('')
  const [username,setusername]=useState('')
  const [password,setpassword]=useState('')

  const reg=(e)=>{
    e.preventDefault();
    try {
      axios.post('https://gopi-sdlc-erode.onrender.com/',{email,username,password}).then((s)=>{
        alert('Data saved!!!')
        console.log(s)
      }).catch((err)=>{
        console.log(err)
      })
    } catch (error) {
      console.log(error.message)
    }
  }
  return (
    <>
      <h1>
        Register user
      </h1>
      <form onSubmit={reg}>
        <input type="email" placeholder="Enter email" value={email} onChange={(e)=>setmail(e.target.value)}/>
        <input type="text" placeholder="Enter username" value={username} onChange={(e)=>setusername(e.target.value)}/>
        <input type="password" placeholder="Enter password" value={password} onChange={(e)=>setpassword(e.target.value)}/>
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default App
