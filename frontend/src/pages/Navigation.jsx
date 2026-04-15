import React, { useContext } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import axios from '../services/axiosInstance'

export default function Navigation() {
  const { user, logout } = useContext(AuthContext)
  const navigate=useNavigate()
  async function handleLogout(){
    await axios.post("/logout")
      .then(res=>{
        logout()
        navigate("/login")
      })
      .catch(err=>{
        console.log(err)
      })
  }
  return (
    <div>
      <Link to="/">Home</Link>
      {
        !user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )
      }
      {
        user?.role === "seller" && (
          <>
            <Link to="/seller/add-product">Add Product</Link>
            <Link to="/seller/dashboard">Dashboard</Link>
            <Link onClick={handleLogout}>Logout</Link>
          </>
        )
      }
      {
        user?.role === "buyer" && (
          <>
            <Link to="/buyer/dashboard">Dashboard</Link>
            <Link to="/buyer/cart">Cart</Link>
            <Link to="/buyer/order">Orders</Link>
            <Link onClick={handleLogout}>Logout</Link>
          </>
        )
      }
    </div>
  )
}
