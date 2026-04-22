import React, { useState } from 'react'
import axios from '../../services/axiosInstance'

export default function Checkout() {
    const [address, setAddress] = useState("")
    const [loading,setLoading]=useState(false)

    async function handleCheckout(){
        let cart
        try{
            await axios.get("/cart")
                .then(res=>{
                    console.log(res)
                    cart=res.data.items
                })
                console.log(cart)
            const user= JSON.parse(localStorage.getItem("user"))
            await axios.post("/payment/create-checkout",{
                items:cart,
                email:user.email,
                address
            })
            .then((res)=>{
                if(res.status==200){
                    window.location.href=res.data.url
                }
            })
        }
        catch(err){
            console.log(err.response)
        }
    }

    return (
        <div className='container'>
            <div className='row justify-content-center'>
                <div className='col-12 col-md-8'>
                    <h2>Checkout</h2>
                    <textarea className='form-control mb-3' placeholder='Enter address' 
                    onChange={(e)=>setAddress(e.target.value)}></textarea>
                    <button className='btn btn-primary' onClick={handleCheckout} disabled={loading}>
                        {loading?"Redirecting":"Pay now"}
                    </button>
                </div>
            </div>
        </div>
    )
}
