import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from '../components/Card'

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`);
      setUserData(response.data);
    };
    fetchData();
  }, [index]);


  let printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {

      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }

  return (
  <div className="bg-black h-screen p-4 text-white">

    <h1 className="text-center text-3xl font-bold mb-5 text-white-400 tracking-wide">
        Image Gallery
    </h1>

    <div className="flex h-[82%] flex-wrap gap-6 justify-center overflow-y-auto p-2">
        {printUserData}
    </div>

    <div className="flex justify-center items-center gap-6 mt-4">
        
        <button
            className={`px-5 py-2 rounded-lg font-semibold bg-rose-200 text-black transition-all
                ${index === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-rose-600 active:scale-95"}`}
            disabled={index === 1}
            onClick={() => {
                if (index > 1) {
                    setIndex(index - 1)
                    setUserData([])
                }
            }}
        >
            Prev
        </button>

        <h4 className="text-lg font-semibold">Page {index}</h4>

        <button
            className="px-5 py-2 rounded-lg box-shadow: var(--shadow-lg)  font-semibold bg-rose-200 text-black hover:bg-rose-600 active:scale-95 transition-all"
            onClick={() => {
                setUserData([])
                setIndex(index + 1)
            }}
        >
            Next
        </button>

    </div>

</div>


  )
}

export default App