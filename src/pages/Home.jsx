import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../assets/hero_image.png'
import New_Collection from '../components/NewCollection'
import All_Collection from '../components/AllCollection'

const Home = () => {
  return (
    <> 
    <div className='grid md:flex px-[10%] items-center justify-between w-full'>
      <div className='flex flex-col justify-center mt-6 items-start w-full md:w-[60%]'>
        <h1 className='text-5xl md:text-7xl block'>Explore <span className='text-red-600'>New Outfits</span> Collection</h1>
        <p className='text-gray-600 text-2xs'>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
        <Link to='/collections' className='flex w-40 h-10 justify-center items-center text-white bg-red-600 hover:bg-red-500 transition-all'> View Collections</Link>
      </div>
      <img className='w-full md:w-[35%] ' src={Hero} alt="" />
    </div>
    <New_Collection/>
    <All_Collection/>
    </>
   
  )
}

export default Home