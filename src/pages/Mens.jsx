import React from 'react'
import mens_banner from '../assets/banner_mens.png'
import Men_Collection from '../components/MenCollection'

const Mens = () => {
  return (
    <div>
      <img src={mens_banner} alt="" />
      <Men_Collection/>
    </div>
  )
}

export default Mens