import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Productapp from './Productapp'
import Products from './Products'
import Viewmore from './Viewmore'
import Multiplsforms from './Multiplsforms'
import Forms from './Forms'


const App = () => {
  return (
    <BrowserRouter>
    <Forms/>
    <Products/>
    <Routes>
      {/* <Route path='/' element={<Productapp />}   />
      <Route path='/viewmore/:id' element={<Viewmore />}   /> */}
    </Routes>
    </BrowserRouter>
  )
}

export default App