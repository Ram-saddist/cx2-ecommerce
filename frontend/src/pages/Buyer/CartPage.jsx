import { useEffect, useState } from 'react'
import axios from '../../services/axiosInstance'
import { useNavigate } from 'react-router-dom'

export default function CartPage() {
    const navigate = useNavigate()
    const [cart, setCart] = useState(null)
    useEffect(() => {
        fetchCartDetailes()
    }, [])
    async function fetchCartDetailes() {
        axios.get("/cart")
            .then((res) => {
                console.log(res.data)
                setCart(res.data)
            })
            .catch(err => {
                console.log(err)
            })
    }
    async function updateCart(productId, quantity) {
        console.log(productId, quantity)
        axios.put("/cart/update", { productId, quantity })
            .then(res => {
                fetchCartDetailes()
            })
            .catch(err => {
                console.log(err)
            })
    }
    async function removeItem(productId) {
        axios.delete(`/cart/remove/${productId}`)
            .then(res => {
                if (res.status === 200) {
                    alert("Product from cart deleted")
                    fetchCartDetailes()
                }
            })
            .catch(err => {
                console.log(err)
            })
    }

    if (!cart || cart.length === 0) {
        return (
            <div className='text-center'>
                <h2>Your cart is empty</h2>
            </div>
        )
    }

    const totalPrice = cart.items.reduce((acc, item) => {
        return acc + item.product.price * item.quantity
    }, 0)

    return (
        <div className='container mt-5'>
            <h2>Your cart items</h2>
            <div className="row">
                <div className='col-12 col-md-8'>
                    {
                        cart.items.map((i) => (
                            <div class="card" key={i.product._id} style={{ width: "18rem" }}>
                                <img src={i.product.images[0]} class="card-img-top" alt="..." />
                                <div class="card-body">
                                    <h5 class="card-title">Name: {i.product.name}</h5>
                                    <p class="card-text">Price: {i.product.price}</p>
                                    <p class="card-text">Quantity:{i.quantity}</p>
                                    <div className='d-flex gap-2 align-items-center'>
                                        <button className='btn btn-primary'
                                            onClick={() => updateCart(i.product._id, i.quantity + 1)}>
                                            +
                                        </button>
                                        <button className='btn btn-warning'
                                            onClick={() => updateCart(i.product._id, i.quantity - 1)}>
                                            -
                                        </button>
                                        <button className='btn btn-danger' onClick={() => removeItem(i.product._id)}>
                                            Remove Item
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>

                <div className='col-12 col-md-4'>
                    <div className='card p-3 '>
                        <h2>Order summary</h2>
                        <p>
                            <span>Total Items:</span>
                            <strong>{cart.items.length}</strong>
                        </p>
                        <p>
                            <span>Total Price:</span>
                            <strong>{totalPrice}</strong>
                        </p>
                        <button className='btn btn-warning' 
                            onClick={()=>navigate("/buyer/checkout")}
                            >Proceed to checkout
                        </button>
                    </div>
                </div>
                
            </div>
        </div>
    )
}
