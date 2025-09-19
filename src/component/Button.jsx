import React from 'react'
import { Link } from 'react-router-dom'

function Button() {
  return (
    <div>
      <button className='bg-[#0065FE] text-white py-[12px] px-[24px] rounded-[100px]'>
<Link to='try'>    try for free    </Link>
      </button>
    </div>
  )
}

export default Button
