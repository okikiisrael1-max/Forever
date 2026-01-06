import React from 'react'
import all_product from '../assets/all_product'
import { Link } from 'react-router-dom'

const MenCollection = () => {

    const menCollection = all_product.filter(men => men.category === 'men')

  return (
    <div className='flex flex-col px-[10%] pt-10'>
        <h1 className='text-center text-3xl font-extrabold'>
        Latest <span className='text-red-600'>Collections</span>
      </h1>
      <div className='flex mx-auto my-1 h-2 w-32 bg-red-600 rounded-full'/>

      {/* Grid container should NOT be inside .map */}
      <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6'>
        {menCollection.map((men) => (
          <div key={men.id} className='flex flex-col w-full items-start overflow-hidden'>
            <img className='w-full object-cover hover:scale-110 transition-all' src={men.image} alt={men.name} />
            <h1 className='mt-2 font-semibold'>{men.name}</h1>

            <span className='flex justify-between items-center w-full mt-1'>
              <p className='text-gray-500 line-through'>${men.old_price}</p>
              <p className='font-semibold'>${men.new_price}</p>
            </span>
            <Link to={`/product/${men.id}`} className='flex justify-center items-center rounded-lg text-white bg-red-600 w-full h-10'>Check Out</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MenCollection