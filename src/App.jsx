import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import FloatingButtons from './components/FloatingButtons'
import Footer from './components/Footer'
import About from './pages/About'
import ContactPage from './pages/Contact'
import Certificate from './pages/Certificate'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'


const App = () => {
  return (
   <BrowserRouter>
   <ScrollToTop/>
   <Navbar/>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/contact' element={<ContactPage/>}/>
     <Route path='/services' element={<Services/>}/>
       <Route path='/services/:slug' element={<ServiceDetail/>}/>
     <Route path='/certification' element={<Certificate/>}/>
   </Routes>
   <FloatingButtons/>
   <Footer/>
   </BrowserRouter>
  )
}

export default App