import React from 'react'
import Container from '../Layout/Container'
import ecommerce from '../../assets/ecommerce.png'
import football from '../../assets/football.png'
import agence from '../../assets/agence.png'
import panda from '../../assets/panda commerce.png'
import developer from '../../assets/developer portfolio.png'
import nike from '../../assets/nike.png'

const ProjectDetails = () => {
  return (
    <div className='mt-[90px] font-primary'>
      <Container>
           <h2 className='text-4xl font-semibold'>My Projects</h2>

           <div className='pt-[25px]'>

           <div className=' flex justify-between gap-x-5 pb-8'>
             {/* ---card--- */}
            <div className=' relative w-[400px] bg-gray-300 rounded'>
              <div><img className='rounded' src={ecommerce} alt="" /></div>
              <div className='text-center py-5'>
              <h3 className='text-3xl font-semibold'>Ecommerce</h3>
              <p className='text-2xl]'>Create with ReactJs</p>
            </div>
            </div>
            {/* ---card--- */}
            <div className=' relative w-[400px] bg-gray-300 rounded'>
              <div><img className='rounded' src={football} alt="" /></div>
              <div className='text-center py-5'>
              <h3 className='text-3xl font-semibold'>Footbal</h3>
              <p className='text-2xl]'>Create with ReactJs</p>
            </div>
            </div>
            {/* ---card--- */}
            <div className=' relative w-[400px] bg-gray-300 rounded'>
              <div><img className='rounded' src={agence} alt="" /></div>
              <div className='text-center py-5'>
              <h3 className='text-3xl font-semibold'>Agence</h3>
              <p className='text-2xl]'>Create with ReactJs</p>
            </div>
            </div>
           </div>
             
             <div className='flex justify-between gap-x-5'>
               {/* ---card--- */}
            <div className=' relative w-[400px] bg-gray-300 rounded'>
              <div><img className='rounded' src={panda} alt="" /></div>
              <div className='text-center py-5'>
              <h3 className='text-3xl font-semibold'>Panda</h3>
              <p className='text-2xl]'>Create with ReactJs</p>
            </div>
            </div>
            {/* ---card--- */}
            <div className=' relative w-[400px] bg-gray-300 rounded'>
              <div><img className='rounded' src={developer} alt="" /></div>
              <div className='text-center py-5'>
              <h3 className='text-3xl font-semibold'>Developer</h3>
              <p className='text-2xl]'>Create with ReactJs</p>
            </div>
            </div>
            {/* ---card--- */}
            <div className=' relative w-[400px] bg-gray-300 rounded'>
              <div><img className='rounded' src={nike} alt="" /></div>
              <div className='text-center py-5'>
              <h3 className='text-3xl font-semibold'>Nike</h3>
              <p className='text-2xl]'>Create with ReactJs</p>
            </div>
            </div>
             </div>
            

           </div>
      </Container>
    </div>
  )
}

export default ProjectDetails