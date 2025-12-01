import React from 'react'
import Navbar from './components/Navbar'
import Hero from './hero/hero'
import LatestCollection from './components/LatestCollection'
import './App.css'
import BestSeller from './components/BestSeller'
import OurPolicy from './components/OurPolicy'
import NewsletterBox from './components/NewsletterBox'
import Footer from './components/Footer'
import Collection from './pages/Collection'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import "./App.css"
import SearchBar from './components/SearchBar'
import About from './pages/About'
import Contact from './pages/Contact'
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Toast from './components/Toast'
import PlaceOrder from './pages/Place-Order'
import MyOrders from './pages/MyOrders'
import Login from './pages/Login'
const App = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") {
      navigate("/"); // Refresh hone par default route par le jao
    }
  }, [])
  return (
    <div>
    <Navbar/>
    <SearchBar/>
      {/* <Navbar/>
      {/* <Hero/>
      <LatestCollection/>
      <BestSeller/>
      <OurPolicy/>
      <NewsletterBox/>
      <Footer /> */}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/collection' element={<Collection/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/product/:id' element={<Product/>}/>
  <Route path='/cart' element={<Cart/>}/>
  <Route path='/place-order' element={<PlaceOrder/>}/>
  <Route path='/login' element={<Login/>}/>
      <Route path='/my-orders' element={<MyOrders/>}/>
  <Route path='*' element={<div>404 Not Found</div>}/>


      </Routes>
  <Toast />
     <Footer/> 
    </div>
  )
}

export default App
