import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Body = () => {
  return (
    <div className='h-[90hv] py-10  flex'>
      <Leftcontent />
      <Rightcontent />
    </div>
  )
}

export default Body
