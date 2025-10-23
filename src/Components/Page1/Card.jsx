import React from 'react'

const Card = (props) => {
    const {image,number,content,button,buttonbg} = props;
  return (
    <div className=' h-full w-64 rounded-3xl overflow-hidden shrink-0 relative  mr-4'>
        <img src={image} className='h-full w-full object-cover'  />
        
            <div className=' absolute top-0  h-full w-full p-4'>
                <h1 className='rounded-full bg-white w-10 h-10 flex justify-center items-center'>
                    {number}
                </h1>
                <p className='tracking-widest text-white mt-50 pr-4'>
                    {content}
                </p>
                <div className='  text-white flex mt-20 justify-around '>
                    <button className={`${buttonbg} rounded-lg px-6 cursor-pointer`}>
                        {button}
                    </button>
                    <img src='\public\arrow-right-line.svg' className={` ${buttonbg} w-8 h-8text-white rounded-full p-1`}  />
                </div>
            </div>
        
      
    </div>
  )
}

export default Card
