const express = require("express")
const router = express.Router()
const transporter = require("../utils/sendEmail.js")
const bcrypt = require("bcrypt")
const Seller = require("../models/Seller.js")
const { generateAccessToken, generateRefreshToken } = require("../utils/generateTokens.js")

router.post("/send-otp", async (req, res) => {
    const { email } = req.body
    try {
        let seller = await Seller.findOne({ email })
        if (!seller) {
            seller = new Seller({ email })
        }
        let otp = Math.floor(90000 * Math.random() + 10000)
        seller.otp = otp
        seller.otpExpiry = Date.now() + 5 * 60 * 1000
        await seller.save()

        await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: "OTP verification mail",
            html: `<h2>OTP for email vaerification is ${otp}</h2>`
        })

        return res.status(201).json({ message: "Email send successfully" })
    }
    catch (err) {
        console.log("server error in send-otp endpoint", err)
        return res.status(500).json({ message: `internal server error ${err}` })
    }
})

router.post("/verify-otp", async (req, res) => {
    try {
        const { email, otp } = req.body
        const seller = await Seller.findOne({ email })
        if (!seller) {
            return res.status(400).json({ message: "User didnt created one time password" })
        }
        if (seller.otp != otp || Date.now() > seller.otpExpiry) {
            return res.status(400).json({ message: "OTP expired" })
        }
        seller.isEmailVerified = true
        seller.otp = null
        seller.otpExpiry = null
        await seller.save()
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
        const seller = await Seller.findOne({ email })
        if (!seller.isEmailVerified) {
            return res.status(400).json({ message: "This user didnt verified the email" })
        }
        if (seller.password) {
            return res.status(400).json({ message: "User already exisiting" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        seller.name = name
        seller.password = hashedPassword
        await seller.save()
        return res.status(201).json({ message: "Seleer is registered successfully" })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Internal server error while registering seller" })
    }
})

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body
        console.log("email",email,password, req.body)
        const seller = await Seller.findOne({ email })
        console.log(seller)

        if (!seller) {
            return res.status(400).json({ message: "Invalid email or user not found" })
        }
        const isMatch = await bcrypt.compare(password, seller.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" })
        }
        const accessToken = generateAccessToken(seller)
        const refreshToken = generateRefreshToken(seller)
        seller.refreshToken = refreshToken
        await seller.save()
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
                id: seller._id,
                email: seller.email,
                name: seller.name,
                role: seller.role
            },
            message: "Login successful"
        })
    }
    catch (err) {
        console.log("Error from seller login", err)
        return res.status(500).json({ message: `Error from seller login ${err}` })
    }
})


module.exports = router