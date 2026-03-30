import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Product from './Product'
import ProductPage from './ProductPage'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/product/:id" element={<ProductPage />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App