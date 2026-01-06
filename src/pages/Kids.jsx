import React from 'react'
import KidCollection from '../components/KidCollection'
import banner_kids from '../assets/banner_kids.png'

const Kids = () => {
  return (
    <div>
      <img src={banner_kids} alt="" />
      <KidCollection/>
    </div>
  )
}

export default Kids