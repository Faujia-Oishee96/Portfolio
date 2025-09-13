import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router'
import Background from './Background'

const Main = () => {
  return (
    <div>
 
        <Navbar/>
        
      <Outlet/>
      
    </div>
  )
}

export default Main