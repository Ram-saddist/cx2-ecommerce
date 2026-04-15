import React, { useState } from 'react'
import axios from '../../services/axiosInstance.js'
import { useNavigate } from 'react-router-dom'
export default function Register() {
    const navigate=useNavigate()
    const [formData, setFormData] = useState({
        name: "", email: "", password: ""
    })
    const [otp, setOtp] = useState("")
    const [otpSent, setOtpSent] = useState(false)
    const [emailVerified, setEmailVerified] = useState(false)
    const [loading, setLoading] = useState(true)
    async function handleRegister(e) {
        e.preventDefault()
        await axios.post("/seller/register",formData)
            .then((res)=>{
                alert(res.data.message)
                navigate("/seller/login")
            })
            .catch(err=>{
                console.log(err.response)
            })
    }
    function handleChange(e){
        setFormData((prev)=>({
            ...prev,
            [e.target.name]:e.target.value
        }))
    }
    function handleSendOtp(e){
        e.preventDefault()
        axios.post("/seller/send-otp",{email:formData.email})
            .then((res)=>{
                if(res.status==201){
                    alert(res.data.message)
                    setOtpSent(true)
                }
            })
    }
    function handleVerify(e){
        e.preventDefault()
        axios.post("/seller/verify-otp",{email:formData.email,otp})
            .then((res)=>{
                if(res.status==200){
                    alert(res.data.message)
                    setEmailVerified(true)
                    setOtpSent(false)
                    setLoading(false)
                }
            })
    }
    return (
        <div className='container'>
            <div className="row">
                <form className='col-12 col-md-6' onSubmit={handleRegister}>
                    <h2>Seller Registration</h2>
                    <div className='mb-3'>
                        <input 
                            type="text" 
                            placeholder='Enter name' 
                            className='form-control' 
                            name="name"
                            onChange={handleChange}
                            />
                    </div>
                    <div className='row mb-3'>
                        <div className='col-9'>
                            <input 
                            type="email" 
                            placeholder='Enter email' 
                            className='form-control' 
                            name="email"
                            onChange={handleChange}
                            />
                        </div>
                        <button className='col-2 btn btn-warning btn-' onClick={handleSendOtp}>send otp</button>
                    </div>
                    {
                        otpSent && (
                            <div className='mb-3 row'>
                                <div className='col-9'>
                                    <input 
                                    type="text" className='form-control'
                                    placeholder='Enter the OTP which u get in mail' 
                                    onChange={(e)=>setOtp(e.target.value)}/>
                                </div>
                                <button className='col-3 btn btn-info' onClick={handleVerify}>Verify OTP</button>
                            </div>
                        )
                    }
                    <div className='mb-3'>
                        <input 
                            type="password" 
                            placeholder='Enter password' 
                            className='form-control' 
                            name="password"
                            onChange={handleChange}
                            />
                    </div>
                    <div>
                        <button className='btn btn-success' disabled={loading}>Submit</button>
                    </div>
                </form>
            </div>

        </div>
    )
}
