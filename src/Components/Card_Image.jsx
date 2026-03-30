import React from 'react'

const Card_Image = (props) => {
  return (
    <div className='w-[32%] bg-gray-200 p-2 rounded'>
      <img 
        src={props.image} 
        alt="" 
        className='w-full h-[200px] object-cover'
      />
      <h1 className='text-lg text-center mt-2'>
        {props.author}
      </h1>
      <a href = {props.url}className='text-red-600 flex justify-center'>{props.url}</a>
    </div>
  )
}

export default Card_Image