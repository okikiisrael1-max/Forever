import React from 'react'
import Women_Collection from '../components/Womencollection'
import banner_women from '../assets/banner_women.png'

const Women = () => {
  return (
    <div>
      <img src={banner_women} alt="" />
      <Women_Collection/>
    </div>
  )
}

export default Women