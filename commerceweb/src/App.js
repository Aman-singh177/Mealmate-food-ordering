
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/navbar/Navbar'
import Home from './pages/Home/Home';
import Cart from './Addcart/Cart';
import Footer from './components/Footer/Footer';
import { useState } from 'react';
import Loginpopup from './components/Loginpopup/Loginpopup';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Verify from './pages/Verify/Verify';
import MyOrders from './pages/MyOrders/MyOrders';
function App() {
  const [showLogin,setShowLogin] = useState(false);
  return (
    <>
    {showLogin ? <Loginpopup setShowLogin={setShowLogin} /> : <></>}
    <div className="App">
      <Navbar setShowLogin={setShowLogin}/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Cart' element={<Cart/>} />
        <Route path='/order' element={<PlaceOrder/>} />
        <Route path='/verify' element={<Verify />} />
        <Route path='/myorders' element={<MyOrders />} />
      </Routes> 
    </div>
    <Footer/>
    </>
  );
}

export default App;
