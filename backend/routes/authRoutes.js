const express = require("express")
const router = express()
const jwt = require("jsonwebtoken")
const SellerSchema = require("../models/Seller")
const BuyerSchema = require("../models/Buyer")


router.post("/regenerate-access-token", async (req, res) => {
    const refreshToken = req.cookies.refreshToken
    if (!refreshToken) {
        return res.status(401).json({ message: "No refresh Token" })
    }
    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN)
        const user = await SellerSchema.findById(decoded.id)
        if (!user) {
            user = await BuyerSchema.findById(decoded.id)
        }

        if (!user || user.refreshToken !== refreshToken) {
            return res.status(403).json({ message: "Invalid token" })
        }

        const newAccessToken = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_TOKEN,
            { expiresIn: "15m" }
        )
        return res.json({
            accessToken: newAccessToken
        })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: `Error from regenerate token ${err}` })
    }
})

router.post("/logout", async (req, res) => {
    const refreshToken = req.cookies.refreshToken
    if (!refreshToken) {
        return res.json({ message: "Already logged out" })
    }
    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN)
        let user = await SellerSchema.findById(decoded.id)
        if(!user){
            user=await BuyerSchema.findById(decoded.id)
        }
        if(user){
            user.refreshToken=null
            await user.save()
        }
        
        res.clearCookie("refreshToken")
        return res.status(200).json({ message: "Used logged out successful" })
    }
    catch (err) {
        console.log("logout route")
        return res.status(500).json({message:"Logout failed"})
    }
})

module.exports= router