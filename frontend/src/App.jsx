import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import SellerRegister from './pages/Seller/SellerRegister.jsx'
import RegisterSelection from './pages/auth/RegisterSelection.jsx'
import Navigation from './pages/Navigation.jsx'
import LoginSelection from './pages/auth/LoginSelection.jsx'
import SellerLogin from './pages/Seller/SellerLogin.jsx'
import ProtectedRoutes from './pages/ProtectedRoutes.jsx'
import AddProduct from './pages/Seller/AddProduct.jsx'
import Home from './pages/Home.jsx'
import BuyerLogin from './pages/Buyer/BuyerLogin.jsx'
import BuyerRegister from './pages/Buyer/BuyerRegister.jsx'
import CartPage from './pages/Buyer/CartPage.jsx'
import Checkout from './pages/Buyer/Checkout.jsx'
import PaymentSuccess from './pages/Buyer/PaymentSuccess.jsx'
import PaymentFailure from './pages/Buyer/PaymentFailure.jsx'

export default function App() {
  return (
    <div>
      <BrowserRouter>
      <Navigation/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path="/login" element={<LoginSelection/>}/>
          <Route path="/seller/login" element={<SellerLogin/>}/>
          <Route path="/buyer/login" element={<BuyerLogin/>}/>
          <Route path='/buyer/register' element={<BuyerRegister/>}/>
          <Route path='/register' element={<RegisterSelection/>}/>
          <Route path='/seller/register' element={<SellerRegister/>}/>
          <Route 
            path="/seller/add-product" 
            element={
              <ProtectedRoutes roles={["seller"]}>
                <AddProduct/>
              </ProtectedRoutes>
            }
          />

          <Route 
            path="/buyer/cart" 
            element={
              <ProtectedRoutes roles={["buyer"]}>
                <CartPage/>
              </ProtectedRoutes>
            }
          />

          <Route 
            path="/buyer/checkout" 
            element={
              <ProtectedRoutes roles={["buyer"]}>
                <Checkout/>
              </ProtectedRoutes>
            }
          />
          <Route path="/payment-success" element={<PaymentSuccess/>}/>
          <Route path="/payment-failure" element={<PaymentFailure/>}/>

        </Routes>
      </BrowserRouter>
    </div>
  )
}
