import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <div className='pt-20'>
      <Navbar/>
      <Outlet/>
    </div>
  )
}

export default App