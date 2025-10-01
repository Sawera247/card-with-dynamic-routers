import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/home/Home'
import ProductDetail from './components/product_detail/ProductDetail'

const App = () => {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product/:id' element={<ProductDetail/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App