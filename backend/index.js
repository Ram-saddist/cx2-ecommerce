const express= require("express")
const app=express() 
const cors=require("cors")
const connectDB= require("./config/db.js")
const sellerRoutes= require("./routes/sellerRoutes.js")
const productsRoute=require("./routes/productRoutes.js")
const authRoutes=require("./routes/authRoutes.js")
const buyerRoutes=require("./routes/buyerRoutes.js")
const cartRoutes=require("./routes/cartRoutes.js")
const paymentRoutes= require("./routes/paymentRoutes.js")

const cookieParser=require("cookie-parser")
require("dotenv").config()
//middleware
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
//for db starting
connectDB(app)
app.get("/",(req,res)=>{
    return res.json({message:"Server is running"})
})

app.use("/api",authRoutes)
app.use("/api/seller",sellerRoutes)
app.use("/api/buyer",buyerRoutes)
app.use("/api/product",productsRoute)
app.use("/api/cart",cartRoutes)
app.use("/api/payment",paymentRoutes)

app.listen(2000,()=>console.log("Server is started on port",2000))