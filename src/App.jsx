import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Kids from './pages/Kids';
import Mens from './pages/Mens';
import Women from './pages/Women';
import Contact from './pages/Contact'
import CartPage from './pages/CartPage'
import Collections from './pages/Collections'
import ProductDetail from './pages/ProductDetail';
import { CartProvider } from './context/CartContext.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  return (
      <>
      <Router><CartProvider>
        <Navbar/>
        
          <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/collections' element={<Collections/>} />
          <Route path="/cart" element={<CartPage />} />
          <Route path='/kids' element={<Kids/>}/>
          <Route path='/mens' element={<Mens/>}/>
          <Route path='/women' element={<Women/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/product/:id' element={<ProductDetail/>} />
          <Route path='*' element={<h1 className='font-black text-3xl text-center'>Page Not Found</h1>}/>
        </Routes>
        <Footer/>
        </CartProvider>
      
      </Router>
      

      
      </>
      

  );
}

export default App