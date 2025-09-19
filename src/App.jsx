
import './App.css'
import Show from './Show-hide.jsx'
import Api from './ApiUse.jsx'
import { Suspense } from 'react'

const loadUser=async()=>{
  const res=await fetch('https://jsonplaceholder.typicode.com/users')
  const data=await res.json()
  return data
}
function App() {
  const fetchUser=loadUser()


  return (
    <>
      
      <h1>Vite + React</h1>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Api fetchUser={fetchUser}></Api>
      </Suspense>
      <hr />
      <Show></Show>

    </>
  )
}

export default App
