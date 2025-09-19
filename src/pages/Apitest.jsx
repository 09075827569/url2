import React, { useEffect, useState } from 'react'

const Apitest = () => {
    const [data, setData] = useState([])
    useEffect(() => {
         fetch('https://pokeapi.co/api/v2/pokemon?limit=30&offset=20')
         .then(response => response.json())
         .then(json => {setData(json); console.log(json)})
    }, [])
  return (
    <div>
      {
        data && data.results?.length > 0 && data.results.map((value, index) => {
            return (
                <div className='border-2 border-blue-400 flex gap-4'>
                    <p className='text-lg text-amber-300'>{value.name}</p>
                    <a href={value.url}>Link to {value.name}</a>
                </div>
            )
        })
      }
    </div>
  )
}

export default Apitest
