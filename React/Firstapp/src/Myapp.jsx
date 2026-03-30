import React, { useState } from 'react'
import Products from './Products'

function Myapp() {
    // let index = 0
    const prices  = ['100', '120', '160', '170']
const [price, setPrice]= useState(prices[0])
const updatePrice = (value)=>{
    setPrice(value)
}
  return (
    <div>
        <h1>Hello world</h1>
        <h1>{price}</h1>
       < Products 
       Name="iPhone 7" 
       Description = "more powerful than iphone 6"
       YearOfRrelease = "2015"
       price= {prices[0]}
       updateprice={updatePrice}
       />
       <Products 
       Name="iPhone 8 plus" 
       Description = "more effiecient"
       YearOfRrelease = "2016"
       price= {prices[1]}
       updateprice={updatePrice}
       />
       <Products 
       Name="iPhone X" 
       Description = "more powerful "
       YearOfRrelease = "2017"
       price= {prices[2]}
       updateprice={updatePrice}
       />
       <Products 
       Name="iPhone 11 Pro" 
       Description = "Super Weapon"
       YearOfRrelease = "2019"
       price= {prices[3]}
       updateprice={updatePrice}
       />


        </div>
  )
}

export default Myapp