import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import TryForFree from './pages/TryForFree';
import Login from './pages/Login';
import Home from './pages/Home';
import Notfound from './pages/Notfound';
import Signin from './pages/Signin';
import Apitest from './pages/Apitest';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
function App() {  
 
  return (
      <Router >
        <Routes>
          <Route index element={<Home />} />
          <Route path='login' element={<Login />} />
          <Route path='try' element={<TryForFree />} />
          <Route path='*' element={<Notfound />} />
          <Route path= 'sign' element={<Signin />} />
           <Route path= 'pricing' element={<Pricing />} />
          <Route path='api' element={<Apitest/>}/>
               <Route path='features' element={<Features/>}/>
        </Routes>

     </Router>
 

  )
}


export default App
