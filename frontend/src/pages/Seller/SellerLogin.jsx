import React,{useState,useContext} from 'react'
import {AuthContext} from '../../context/AuthContext.jsx'
import {useNavigate} from 'react-router-dom'
import axios from '../../services/axiosInstance.js'
export default function SellerLogin() {
    const [loginData,setLoginData]=useState({
        email:"",password:""
    })
    const {login}= useContext(AuthContext)
    const navigate= useNavigate()
    async function handleLogin(e){
        e.preventDefault()
        console.log(loginData)
        await axios.post("/seller/login",loginData)
            .then((res)=>{
                if(res.status==200){
                    login(res.data)
                    alert(res.data.message)
                    navigate("/")
                }
            })
            .catch(err=>{
                console.log(err.response)
            })
    }
    function handleChange(e){
        setLoginData((prev)=>({
            ...prev,
            [e.target.name]:e.target.value
        }))
    }
  return (
    <div className='container'>
        <div className="row">
            <form onSubmit={handleLogin} className="col-12 col-md-6">
                <div className='mb-3'>
                    <input 
                        type='email' 
                        className='form-control'
                        name='email'
                        placeholder='Enter email' 
                        onChange={handleChange}/>
                </div>
                <div className='mb-3'>
                    <input 
                        type='passqord' 
                        name='password'
                        className='form-control'
                        placeholder='Enter password' 
                        onChange={handleChange}/>
                </div>
                <button className='btn btn-success'>Login</button>
            </form>
        </div>
    </div>
  )
}
