import React from 'react'
import all_product from '../assets/all_product'
import { Link } from 'react-router-dom'

const Kid = () => {
  const kidsCollections = all_product.filter(kids => kids.category === 'kid')

  return (
    <div className='flex flex-col px-[10%] pt-10'>
      
    <h1 className='text-center text-3xl font-extrabold'>
        KIds <span className='text-red-600'>Collections</span>
      </h1>
      <div className='flex mx-auto my-1 h-2 w-32 bg-red-600 rounded-full'/>

      {/* Grid container should NOT be inside .map */}
      <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6'>
        {kidsCollections.map(kids => (
          <div key={kids.id} className='flex flex-col w-full items-start overflow-hidden rounded-lg bg-gray-100'>
            <img className='w-full object-cover hover:scale-110 transition-all' src={kids.image} alt={kids.name} />
            <h1 className='mt-2 font-semibold'>{kids.name}</h1>

            <span className='flex justify-between items-center w-full mt-1'>
              <p className='text-gray-500 line-through'>${kids.old_price}</p>
              <p className='font-semibold'>${kids.new_price}</p>
            </span>
            <Link to={`/product${kids.id}`} className='flex justify-center items-center rounded-lg text-white bg-red-600 w-full h-10'>Check Out</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Kid