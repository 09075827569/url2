import React from 'react'
import Navbar from '../component/Navbarfolder/navbar'
import Option from '../component/opt'
import HamburgerComponent from '../hamburger'
import Write from '../component/writ'
import Seam from '../component/seam'
import G3 from '../component/g3'
import {useRef} from 'react'
import Signup from '../component/signup'
function Header() {

  const formRef = useRef("")


  function handlesubmit(e){
   e.preventDefault()
   console.log(useRef.current.value)
  }
  return (
    <div>
     
    <header>
      <Navbar />
       <h1>{formRef.current.value}hello</h1>

       <form action="" onSubmit={handlesubmit}>
<input type="text" ref={formRef} />
<input type="submit" />

       </form>
    </header>
     
    </div>
  )
}

export default Header
