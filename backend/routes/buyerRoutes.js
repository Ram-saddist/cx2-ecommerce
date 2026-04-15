const express=require("express")
const router=express.Router() 
const transporter=require("../utils/sendEmail")
const Buyer= require("../models/Buyer")
const bcrypt= require("bcrypt")
const {generateAccessToken,generateRefreshToken}= require("../utils/generateTokens")

router.post("/send-otp", async (req, res) => {
    const { email } = req.body
    try {
        let buyer = await Buyer.findOne({ email })
        if (!buyer) {
            buyer = new Buyer({ email })
        }
        let otp = Math.floor(90000 * Math.random() + 10000)
        buyer.otp = otp
        buyer.otpExpiry = Date.now() + 5 * 60 * 1000
        await buyer.save()

        await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: "OTP verification mail sent for Buyer",
            html: `<h2>OTP for email vaerification is ${otp}</h2>`
        })

        return res.status(201).json({ message: "OTP send successfully" })
    }
    catch (err) {
        console.log("server error in send-otp endpoint for buyer", err)
        return res.status(500).json({ message: `internal server error ${err}` })
    }
})

router.post("/verify-otp", async (req, res) => {
    try {
        const { email, otp } = req.body
        const buyer = await Buyer.findOne({ email })
        if (!buyer) {
            return res.status(400).json({ message: "User didnt created one time password" })
        }
        if (buyer.otp != otp || Date.now() > buyer.otpExpiry) {
            return res.status(400).json({ message: "OTP expired" })
        }
        buyer.isEmailVerified = true
        buyer.otp = null
        buyer.otpExpiry = null
        await buyer.save()
        return res.status(200).json({ message: "Email verified" })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Internal server error while verifying otp" })
    }
})

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body
        const buyer = await Buyer.findOne({ email })
        if (!buyer.isEmailVerified) {
            return res.status(400).json({ message: "This user didnt verified the email" })
        }
        if (buyer.password) {
            return res.status(400).json({ message: "User already exisiting" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        buyer.name = name
        buyer.password = hashedPassword
        await buyer.save()
        return res.status(201).json({ message: "Seleer is registered successfully" })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Internal server error while registering buyer" })
    }
})

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body
        console.log("email",email,password, req.body)
        const buyer = await Buyer.findOne({ email })
        console.log(buyer)

        if (!buyer) {
            return res.status(400).json({ message: "Invalid email or user not found" })
        }
        const isMatch = await bcrypt.compare(password, buyer.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" })
        }
        const accessToken = generateAccessToken(buyer)
        const refreshToken = generateRefreshToken(buyer)
        buyer.refreshToken = refreshToken
        await buyer.save()
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            path: "/",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        res.status(200).json({
            accessToken: accessToken,
            user: {
                id: buyer._id,
                email: buyer.email,
                name: buyer.name,
                role: buyer.role
            },
            message: "Login successful"
        })
    }
    catch (err) {
        console.log("Error from buyer login", err)
        return res.status(500).json({ message: `Error from buyer login ${err}` })
    }
})


module.exports=router