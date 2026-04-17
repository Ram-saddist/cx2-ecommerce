const jwt = require("jsonwebtoken")
const Seller = require("../models/Seller.js")
const Buyer=require('../models/Buyer.js')
const protect = async (req,res,next)=>{
    let token
    if(
        req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            try{
                token= req.headers.authorization.split(" ")[1]
                const decoded=jwt.verify(token,process.env.JWT_TOKEN)
                let user;
                    if(decoded.role=="seller"){
                        user=await Seller.findOne({_id:decoded.id})
                                    .select("-password -refreshToken")
                    }
                    else if(decoded.role=="buyer"){
                        user=await Buyer.findOne({_id:decoded.id})
                                    .select("-password -refreshToken")
                    }
                    if(!user){
                        return res.status(401).json({message:"User not found"})
                    }
                    req.user=user
                   
                next()
            }
            catch(err){
                console.log("from protect",err)
                return res.status(401).json({mesage:"Unauthorized. Login once again"})
            }
    }
}
const authorizeRole= (...roles)=>{
    return(req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(400).json({
                message:"Access denied."
            })
        }
        next()
    }
}
module.exports={protect,authorizeRole}