import { Outlet } from "react-router-dom"

import Navbar from '../component/Navbarfolder/navbar'
import Option from '../component/opt'
import HamburgerComponent from '../hamburger'
import Write from '../component/writ'
import Seam from '../component/seam'
import G3 from '../component/g3'
import Signup from '../component/signup'
import Writeup from '../component/writeup'
import Features from "./Features"
import Onestop from "../component/Onestop"
import Pricing from "./Pricing"
import UrlTrimmer from "../component/Urltrim"
function Home() {
  return (
    <div>
      <Navbar />
      <HamburgerComponent />
      <Option />
      <Write />
      <Signup />
      <Seam />
      <G3 />
<Onestop />
      <Features />
    

      {/* Nested pages (like /features) will appear here */}
      <Outlet />  

      <Writeup />
      <Pricing />
        <UrlTrimmer />

    </div>
  )
}

export default Home
