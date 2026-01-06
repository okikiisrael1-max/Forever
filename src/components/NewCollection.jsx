import React from 'react'
import { Link } from 'react-router-dom'
import new_collections from '../assets/new_collections'

const New_Collection = () => {
  return (
    <div className='flex flex-col px-[10%]'>
      <h1 className='text-center text-3xl font-extrabold'>
        Latest <span className='text-red-600'>Collections</span>
      </h1>
      <div className='flex mx-auto my-1 h-2 w-32 bg-red-600 rounded-full'/>

      {/* Grid container should NOT be inside .map */}
      <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 overflow-hidden gap-6 mt-6'>
        {new_collections.map((collection, index) => (
          <div key={index} className='flex flex-col w-full items-start overflow-hidden'>
            <img className='w-full object-cover hover:scale-110 transition-all rounded-lg' src={collection.image} alt={collection.name} />
            <h1 className='mt-2 font-semibold'>{collection.name}</h1>

            <span className='flex justify-between items-center w-full mt-1'>
              <p className='text-gray-500 line-through'>${collection.old_price}</p>
              <p className='font-semibold'>${collection.new_price}</p>
            </span>
            <Link to={`/product/${collection.id}`} className='flex justify-center items-center rounded-lg text-white bg-red-600 w-full h-10'>Check Out</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default New_Collection
