import React from 'react'
import Container from '../Layout/Container'
import Oishee from '../../assets/Oishee.png'

const AboutDetails = () => {
  return (
    <div className='mt-[150px] font-primary'>
      <Container>
        {/*-------------About part------------*/}
           <div className='flex justify-between items-center'>
            <div >
                 <h3 className='text-3xl font-semibold'>Hi! I Faujia Akhtar <span className='text-blue-600'>Oishee</span></h3>
                 <p className='text-xl w-[525px] pt-4 leading-7'> I'm a Frontend developer with a passion for web development. I enjoy developing simple, clean and slick websites that provide real value to the end user.</p>
            </div>
            <div>
              <img src={Oishee} alt="" />
             
            </div>
           </div>

           {/*-------------skill Part--------------*/}
           <div className='pt-[50px]'>

            <h1 className='text-4xl font-bold'>Skill</h1>

            <div>

              {/* ----html part---- */}
            <div>
              <h3 className=' pt-4 pb-2 text-2xl'>HTML</h3>
              <div className=' relative rounded h-5 w-[50%] bg-gray-300'>
                <div className='absolute top-0 left-0 bg-gray-400 w-[98%] h-5 rounded'><span className='absolute top-[-25px] left-[98%] text-xl'>98%</span></div>
              </div>
            </div>

            {/* ----css part---- */}
            <div>
              <h3 className=' pt-4 pb-2 text-2xl'>CSS</h3>
              <div className='relative rounded h-5 w-[50%] bg-gray-400'>
                <div className='absolute top-0 left-0 bg-green-950 w-[98%] h-5 rounded'><span className='absolute top-[-25px] left-[98%] text-xl'>98%</span></div>
              </div>
            </div>

            {/* ----Bootstrap Part---- */}
            <div>
              <h3 className=' pt-4 pb-2 text-2xl'>Bootstrap</h3>
              <div className='relative rounded h-5 w-[50%] bg-blue-600'>
                <div className='absolute top-0 left-0 bg-green-950 w-[95%] h-5 rounded'><span className='absolute top-[-25px] left-[98%] text-xl'>95%</span></div>
              </div>
            </div>
            {/* ----Tailwind Part---- */}
            <div>
              <h3 className=' pt-4 pb-2 text-2xl'>Tailwind CSS</h3>
              <div className='relative rounded h-5 w-[50%] bg-blue-600'>
                <div className='absolute top-0 left-0 bg-green-950 w-[92%] h-5 rounded'><span className='absolute top-[-25px] left-[98%] text-xl'>92%</span></div>
              </div>
            </div>
            {/* ----Javascript Part---- */}
            <div>
              <h3 className=' pt-4 pb-2 text-2xl'>JavaScript</h3>
              <div className='relative rounded h-5 w-[50%] bg-blue-600'>
                <div className='absolute top-0 left-0 bg-green-950 w-[90%] h-5 rounded'><span className='absolute top-[-25px] left-[98%] text-xl'>90%</span></div>
              </div>
            </div>
            {/* ----ReactJs Part---- */}
            <div>
              <h3 className=' pt-4 pb-2 text-2xl'>ReactJs</h3>
              <div className='relative rounded h-5 w-[50%] bg-gray-300'>
                <div className='absolute top-0 left-0 bg-gray-400 w-[80%] h-5 rounded'><span className='absolute top-[-25px] left-[98%] text-xl'>80%</span></div>
              </div>
            </div>
            
            </div>
           </div>
      </Container>
    </div>
  )
}

export default AboutDetails