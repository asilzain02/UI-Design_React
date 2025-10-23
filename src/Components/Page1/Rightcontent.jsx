import React from 'react'
import Card from './Card'

const Rightcontent = () => {

    const post = [{
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=388.png',

        content: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita dignissimos dolore culpa?',
        button: "Satisfied",
        buttonbg: 'bg-blue-300',
    },
    {
        image: 'https://images.unsplash.com/photo-1507206130118-b5907f817163?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500.png',

        content: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita dignissimos dolore culpa?',
        button: "Unsatisfied",
        buttonbg: 'bg-yellow-300',
    },
    {
        image: 'https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=435.png',

        content: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita dignissimos dolore culpa?',
        button: "Unsatisfied",
        buttonbg: 'bg-green-300',
    },
    {
        image: 'https://images.unsplash.com/photo-1622257071460-bc63b7beb6be?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387.png',

        content: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita dignissimos dolore culpa?',
        button: "satisfied",
        buttonbg: 'bg-green-300',
    },
    {
        image: 'https://images.unsplash.com/photo-1661955571743-583dbaa19c58?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170.png',

        content: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita dignissimos dolore culpa?',
        button: "Unsatisfied",
        buttonbg: 'bg-orange-300',
    },
    {
        image: 'https://images.unsplash.com/photo-1746652433560-fb39d6136620?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387.png',
        content: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita dignissimos dolore culpa?',
        button: "satisfied",
        buttonbg: 'bg-pink-300',
    },
    

]
console.log(post)
  return (
    <div   key="right"  className='w-3/4 h-full overflow-x-scroll flex flex-nowrap mx-2 p-4'>
        
        {post.map(function(elem,idx){
            return <Card key={idx} image={elem.image} number={idx + 1} content={elem.content} button={elem.button} buttonbg={elem.buttonbg}/>
        })}
        
      
    </div>
  )
}

export default Rightcontent
