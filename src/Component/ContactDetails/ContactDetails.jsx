import React from 'react'
import Container from '../Layout/Container'

const ContactDetails = () => {
  return (
    <div className='font-primary mt-[90px] pt-10 pb-[50px] bg-gray-50'>
      <Container>
              <h1 className='text-4xl font-bold'>Contact With Me</h1>
            <div className=' mt-[68px] flex justify-center gap-x-10'>
                <div className=' bg-white py-4 px-4'>
                <h2 className='text-3xl font-semibold'>Contact Form</h2>

                <div  className='flex items-center gap-x-10 pt-5'>
                 <div>
                   <h3 className='text-xl pb-3'>First Name</h3>
                  <input className='  border border-gray-200 px-2 rounded placeholder:px-2 py-2 outline-0' type="text" placeholder='Enter Your Name' />
                 </div>
                 <div>
                   <h3 className='text-xl pb-3'>Last Name</h3>
                  <input className=' border border-gray-200 px-2 rounded placeholder:px-2 py-2 outline-0' type="text" placeholder='Enter Your Name' />
                 </div>
                </div>
               <div>
                <h3 className=' text-xl py-3'>Email</h3>
                <input className='w-full border border-gray-200 px-2 rounded placeholder:px-2 py-2 outline-0' type="email" placeholder='Enter Your Email'  />
               </div>
                 <div>
                  <h3 className=' text-xl py-3'>Write a message</h3>
                <textarea className='w-full h-40 p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 resize-none"
                placeholder="Write something'>
                </textarea>
                <button className='mt-4 px-5 py-4 bg-gray-600 text-white text-xl rounded'>Send Massage</button>
              </div>
              </div>
              <div className='bg-white py-10 px-20'>
                <p className='py-4 text-xl'><span className='mr-2 font-bold'>Address:</span> 53 East Goran Khilgaon Dhaka</p>
                <p className='text-xl'><span className='mr-2 font-bold'>Email:</span> <a href="">faujiaakhteroishee@gmail.com</a></p>
              </div>
            </div>
            
      </Container>
    </div>
  )
}

export default ContactDetails