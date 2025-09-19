import React from 'react'

function Onestop() {
  return (
    <div className='  md:flex   gap-[100px] justify-center mt-[40px] mb-[140px] sm: ml-[20px]  '>
      <div className='text-[30px] font-bold' >
        <h2>
            One stop. <br />
            Four <span className='text-blue-600'>Possibilities.</span>
        </h2>
      </div>

      <div className='md:flex gap-[50px] sm: grid grid-cols-2 ml-[40px] '>
         <div>
        <h2>
            <span className='font-bold text-[30px]'>3M</span> <br />
            <p>Active users</p>
        </h2>
      </div>
       <div>
        <h2>
           <span className='font-bold text-[30px]'> 60M</span> <br />
            <p>links & QR<br />
            cosdes created</p>
        </h2>
      </div>
       <div>
         <h2>
         <span className='font-bold text-[30px]'>1B</span> <br />
            <p>click & Scanned<br />
            connections</p>
        </h2>
      </div>
       <div>
         <h2>
          <span className='font-bold text-[30px]'> 300k</span> <br />
            <p>App integration</p><br />
        
        </h2>
      </div>
      </div>
    </div>
  )
}

export default Onestop
