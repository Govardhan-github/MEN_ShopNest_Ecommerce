import React from 'react'
import Home from './pages/Home';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { BrowserRouter as Router , Routes, Route} from 'react-router-dom';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';



export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/register' element={<Register />}> </Route>
        <Route path='/login' element={<Login />} />
        <Route path='products/:id' element={<ProductDetail />}>  </Route>
        <Route path='cart' element={<Cart />} />
        <Route path='checkout' element ={<Checkout />} />
      </Routes>

      <Footer />
    </Router>

  )
}
