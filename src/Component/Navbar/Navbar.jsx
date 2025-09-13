import React from 'react'
import Container from '../Layout/Container'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div className='font-primary pt-[70px] '>
        <Container>
          <div className='flex justify-between items-center'>
            <div className='text-3xl font-bold w-[20%]'>
              <a href=""> Faujia Oishee</a>
              </div>
            
            <div className='w-[60%]'>
              <ul className='flex gap-x-10 justify-center items-center'>
               <li className='text-[22px]'><Link to="/">Home</Link></li>
               <li className='text-[22px]'><Link to="/about">About</Link></li>
               <li className='text-[22px]'><Link to="/project">Project</Link></li>
               <li className='text-[22px]'><Link to="/contact">Contact Me</Link></li>
              </ul>
            </div>

            <div className='w-[20%]'>
              <button className='bg-blue-600 py-2 px-6 rounded text-white text-[22px]'>Let's Talk</button>
            </div>
          </div>
        </Container>
    </div>
  )
}

export default Navbar