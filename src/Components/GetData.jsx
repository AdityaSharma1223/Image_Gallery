import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card_Image from './Card_Image';

const GetData = () => {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);

  const GetData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=12`
    );
    setData(response.data);
    console.log(response.data);
  }

  const Next = () => {
    setIndex(index + 1);
  }

  const prev = () => {
    if (index > 1) setIndex(index - 1);
  }

  useEffect(() => {
    GetData();
  }, [index]);

  return (
    <div className='p-4'>

      <div className='flex justify-center gap-2'>
        <button onClick={Next} className='bg-red-400 px-3 py-2 rounded'>
          Next
        </button>
        <button onClick={prev} className='bg-red-400 px-3 py-2 rounded'>
          Prev
        </button>
      </div>

      <div className='flex flex-wrap gap-4 mt-4'>
        {data.length === 0 ? (
          <h1>Loading...</h1>
        ) : (
          data.map((elem, idx) => (
            <Card_Image 
              key={idx}
              author={elem.author}
              image={elem.download_url}
              url = {elem.url}
            />
          ))
        )}
      </div>

    </div>
  )
}

export default GetData