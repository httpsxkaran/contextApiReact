import React from 'react'
import { useRef } from 'react'

function App() {
  const name = useRef(null)
  const Lname = useRef(null)
  const email = useRef(null)
  const age = useRef(null)
  function handel(event){
    event.preventDefault()
    console.log(name.current.value)
    console.log(Lname.current.value)
    console.log(email.current.value)
    console.log(age.current.value)
  }
  // (event)=> event.preventDefault()
  return (
  <form action="" onSubmit={handel}>
    <input ref ={name} type="text" placeholder='name' />
    <input ref ={Lname} type="text" placeholder='Lname' />
    <input ref ={email} type="text" placeholder='email' />
    <input ref ={age} type="text" placeholder='age' />
    <input  type="submit"  />
  </form>
  )
}

export default App