import { useState } from 'react'
import axios from '../../services/axiosInstance'

export default function AddProduct() {
  const [product, setProduct] = useState({
    name: "", description: "", price: "", category: "", stock: ""
  })
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState([])
  function handleChange(e) {
    setProduct((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  function handleImageChange(e) {
    console.log(e.target.files)
    let files = Array.from(e.target.files)
    console.log(files)
    setImages(files)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const formData = new FormData()
    formData.append("name", product.name)
    formData.append("description", product.description)
    formData.append("price", Number(product.price))
    formData.append("category", product.category)
    formData.append("stock", Number(product.stock))
    for (let i = 0; i < images.length; i++) {
      formData.append("images", images[i])

    }
    try {
      for (let i of formData.entries()) {
        console.log(i)
      }
      setLoading(true)
      axios.post("/product/add-product", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })
        .then((res) => {
          alert(res.data.message)
          setProduct({
            name: "", description: "", price: "", category: "", stock: ""
          })
          setImages([])
          setLoading(false)
        })

    }
    catch (err) {
      console.log("while adding products", err)
    }
  }
  return (
    <div className='container mt-3'>
      <div className="row">
        <form className="col-12 col-md-6" onSubmit={handleSubmit}>
          <div className="mb-3">
            <h2>Add Product</h2>
          </div>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              name='name'
              value={product.name}
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <input
              type="text"
              className="form-control"
              id="description"
              name='description'
              value={product.description}
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="price" className="form-label">Price</label>
            <input
              type="text"
              className="form-control"
              id="price"
              name='price'
              value={product.price}
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="category" className="form-label">Category</label>
            <input
              type="text"
              className="form-control"
              id="category"
              name='category'
              value={product.category}
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="stock" className="form-label">Stock</label>
            <input
              type="text"
              className="form-control"
              id="stock"
              name='stock'
              value={product.stock}
              onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="image" className="form-label">Upload Images</label>
            <input
              type="file"
              className="form-control"
              multiple
              accept='image/*'
              onChange={handleImageChange} />
          </div>
          <button className='btn btn-warning'>
            {loading ? "Uploading Products..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  )
}
