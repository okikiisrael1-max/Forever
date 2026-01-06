import React, { useState } from 'react'

const Form = () => {

  const [message, useMessage] = useState('')

  return (
    <div>
      <form action="#">
        <h1>Send us a direct message</h1>
        <input placeholder='send your message!' />
      </form>
    </div>
  )
}

export default Form
