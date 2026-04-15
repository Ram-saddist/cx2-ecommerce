const jwt = require("jsonwebtoken")
const Seller = require("../models/Seller.js")
//const Buyer=require('../models/Buyer.js')
const protect = async (req,res, next)=>{
    let token
    if(
        req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            try{
                token= req.headers.authorization.split(" ")[1]
                const decoded=jwt.verify(token,process.env.JWT_TOKEN)
                /*
                    if(decoded.role=="seller"){
                        req.user=await Seller.findById(decoded.id)
                                    .select("-password -refreshToken")
                    }
                    else if(decoded.role=="buyer"){
                        req.user=await Buyer.findById(decoded.id)
                                    .select("-password -refreshToken")
                    }
                */
                req.user=await Seller.findById(decoded.id)
                                    .select("-password -refreshToken")
                
                next()
            }
            catch(err){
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