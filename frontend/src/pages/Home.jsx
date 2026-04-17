import { useState, useEffect, useContext } from 'react'
import axios from '../services/axiosInstance'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const [products, setProducts] = useState([])
  const { user } = useContext(AuthContext)
  console.log(user)
  const navigate = useNavigate()
  useEffect(() => {
    fetchProducts()
  }, [])
  const fetchProducts = async () => {
    try {
      const res = await axios.get("/product/all-products")
      console.log(res.data)
      setProducts(res.data)
    }
    catch (err) {
      console.log(err)
    }
  }
  async function handleAddToCart(id){
    try{
      await axios.post("/cart/add", {productId:id,quantity:1})
        .then(res=>{
          alert("Product added successfully")
        })
    }
    catch(err){
      console.log("error from add function",err)
    }
  }
  return (
    <div className='container'>
      <h2 className='mb-4 text-center'>All Products</h2>
      <div className='row'>
        {
          products.map((p) => (
            <div className='col-md-3 mt-2' key={p._id}>
              <div className='card h-100 '>
                {
                  p.images?.length > 0 && (
                    <img src={`http://localhost:2000/api/product/image/${p.images[0]}`} className='card-img-top' alt={p.name} />
                  )
                }
                <div className="card-body">
                  <p className="card-title">{p.name}</p>
                  <p className="card-text">{p.description}</p>
                  <p className='card-text'>{p.stock}</p>
                  <p className='card-text'>{p.category}</p>
                  <p className='card-text'>{p.price}</p>
                  {
                    user?.role === "buyer" && (
                      <button className='btn btn-primary mx-auto' onClick={() => handleAddToCart(p._id)}>Add to Cart</button>
                    )
                  }
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}
