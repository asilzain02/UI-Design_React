import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-between items-center  m-2 p-4'>
      <div className='border-2 rounded-full bg-black text-white p-2 text-xs uppercase tracking-wide'>
        <h2>
            Target Audience
        </h2>
      </div>
      <div className=''>
        <h2 className='tracking-widest uppercase text-sm font-bold flex flex-col justify-center items-center'>
            Digital Banking Platform
        </h2>
      </div>
    </div>
  )
}

export default Header
