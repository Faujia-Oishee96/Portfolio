import React from 'react'
import Container from '../Layout/Container'
import Oishee from '../../assets/Oishee.png'

const Intro = () => {
  return (
<div className='font-primary mt-[90px] pb-5 bg-gray-50'>
        <Container>
            <div className='flex justify-between items-center'>
                <div>
                    <h3 className='text-2xl pb-[2px]'>Hello! I Am</h3>
                    <h2 className='text-3xl pb-[2px]'><span className='text-blue-600'>Faujia Oishee</span></h2>
                    <h1 className='text-4xl pb-[2px]'>Frontend Developer</h1>
                    <p className='text-xl pb-[2px]'>A passionate and skillfull developer</p>
                    <button className=' mt-5 text-white text-2xl rounded bg-blue-600 p-2'>Download Cv</button>
                </div>
                <div><img className='rounded-full' src={Oishee} alt="" /></div>
            </div>
        </Container>
    </div>
  )
}

export default Intro