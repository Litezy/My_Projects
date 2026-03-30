import React from 'react'

function Products({Name, Description, YearOfRelease,price, updateprice}) {

  const pricechange = Math.floor(Math.random() * 1000)
  return (
    <div>
        
        <div className="products">
        <h1>{Name}</h1>
        <h2 className='italics'>{Description}</h2>
        <h4>{YearOfRelease}</h4>
        <h5>{price}</h5>
        <button onClick={() => updateprice(pricechange)}>Update Price</button>
        </div>
        
    </div>
  )
}

export default Products