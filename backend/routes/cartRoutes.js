const express= require("express")
const mongoose=require("mongoose")
const Cart=require("../models/Cart")
const {protect,authorizeRole}=require("../middleware/authMiddleware")

const router=express.Router()

router.post("/add",
    protect,
    authorizeRole("buyer"),
    async (req,res)=>{
        try{
            console.log("--------user",req.user)
            const {productId,quantity}=req.body 
        
            let cart=await Cart.findOne({buyer:req.user.id})
            console.log("-----------product id",cart,productId)
            if(!cart){
                cart=new Cart({
                    buyer:req.user.id,
                    items:[]
                })
            }
            const existingProduct= cart.items.find((item)=>item.product.toString()===productId)
            if(existingProduct){
                existingProduct.quantity+=quantity||1
            }
            else{
                cart.items.push({
                    product:productId,
                    quantity:quantity||1
                })
            }
            await cart.save()
            return res.status(201).json({message:"Product added"})
        }
        catch(err){
            console.log("error from add to cart",err)
            return res.status(500).json({message:`error from add to cart ${err}`})
        }
    }
)

router.get("/",
    protect,
    authorizeRole("buyer"),
    async (req,res)=>{
        try{
            const cart=await Cart.findOne({
                buyer:req.user.id
            }).populate("items.product")
            res.status(200).json(cart)
        }
        catch(err){
            console.log("error from cart get route",err)
            return res.status(500).json({message:`error from cart get route ${err}`})
        }
    }
)

router.put("/update",
    protect,
    authorizeRole("buyer"),
    async( req,res)=>{
        try{
            const {productId,quantity}= req.body 
            console.log("******",productId,quantity)
            const cart=await Cart.findOne({buyer:req.user.id})
            const item=cart.items.find(i=>i.product.toString()===productId)
            if(item){
                item.quantity=quantity
            }
            await cart.save()
            return res.status(200).json({message:"Updated qunatity"})
        }
        catch(err){
            console.log("error from cart update route",err)
            return res.status(500).json({message:`error from cart update route ${err}`})
        }
    }
)

router.delete("/remove/:productId",
    protect,
    authorizeRole("buyer"),
    async (req,res)=>{
        try{
            const cart=await Cart.findOne({buyer:req.user.id})
            cart.items=cart.items.filter(i=>i.product.toString()!==req.params.productId)
            await cart.save()
            return res.status(200).json({message:"Product deleted from cart successfully"})
        }
        catch(err){
            console.log(err)
            return res.status(500).json({message:`error from cart delete ${err}`})
        }
    }
)



module.exports=router