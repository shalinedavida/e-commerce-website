import React from 'react'
import Home from './Voucher'
import Flashsales from './Flashsales'
import Categories from './Categories'
import Bestselling from './Bestselling'
import Products from './Products'
import Newarrivals from './Newarrivals'
import Signup from '../signup/page'


const page = () => {
  return (
    <div>
      <Home/>
      <Flashsales/>
      <Categories/>
      <Bestselling/>
      <Products/>
      <Newarrivals/>
      
   

    </div>
  )
}

export default page